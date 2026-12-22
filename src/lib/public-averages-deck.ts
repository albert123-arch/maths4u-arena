import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {AveragesModel} from "./public-averages-tools";

const {groups,cards,examples,section,ask}=lessonCards<AveragesModel>();
const main="statistics-averages-and-range",leaves="statistics-stem-and-leaf";
const share="avShare",order="avOrder",votes="avVotes",stem="avStem",outlier="avExtreme",shift="avChange",gap="avGap",pool="avPool";

section("Mean · share the total",main,7,[1,3,6],
  "Imagine sharing a total equally. Add every observation and divide by the number of observations, including any zeros. The unit of the mean is the unit of the readings.",
  ["Repacking seeds","Five trays contain 6, 8, 11, 7 and 13 seeds. There are 45 seeds altogether. An equal share puts 45 ÷ 5 = 9 seeds in each tray. No tray started with exactly 9."]);
ask("Five baskets","The baskets contain 4, 7, 11, 3 and 10 apples. All the apples are shared equally between the five baskets. How many does each get?",share,[4,7,11,3,10,0],7,
  "Level the bars without losing any apples.","The total is 4 + 7 + 11 + 3 + 10 = 35.","There are five baskets. Each receives 35 ÷ 5 = 7 apples.");
ask("Do not lose the zero","A library records 0, 6, 9, 4 and 1 returns in five consecutive ten-minute intervals. Find the mean number of returns per interval.",share,[0,6,9,4,1,0],4,
  "A quiet interval still lasts ten minutes.","The five counts sum to 20. Zero adds nothing but it counts as one observation.","20 ÷ 5 = 4 returns per interval.");
ask("Can a count have a decimal mean?","Five players score 2, 4, 3, 4 and 5 goals in a tournament. Find the mean number of goals per player.",share,[2,4,3,4,5,0],3.6,
  "Keep the result of the division even if it is not a whole number.","The team scored 18 goals.","18 ÷ 5 = 3.6. This average describes the group. No player scored part of a goal.");
ask("An exact fraction","Five journeys take 14, 17, 18, 12 and 20 minutes. Give the exact mean time in minutes.",share,[14,17,18,12,20,0],"81/5",
  "Use the same unit throughout.","14 + 17 + 18 + 12 + 20 = 81 minutes.","Divide by 5. The mean is ~81/5=16.2~ minutes, exactly 16 minutes and 12 seconds.");
ask("Below zero","Five overnight temperatures are −4°C, −2°C, −2°C, 0°C and 3°C. Find the mean temperature in °C.",shift,[1,-5],-1,
  "Include the negative signs when finding the total.","The three negative readings sum to −8. Adding 0 and 3 gives −5.","The mean is −5 ÷ 5 = −1°C.");
ask("What stays unchanged?","When the five bars in the model are levelled to show a fair share, which quantities are always preserved? Select all that apply.",share,[2,5,16,9,13,0],"Total height|Number of bars|Mean height",
  "Compare the readings with the equal shares.","Moving material keeps the total unchanged. The number of bars also stays the same.","Their quotient is the same mean. A tallest bar can become shorter.",["Total height","Height of the tallest bar","Number of bars","Mean height"]);

section("Median and mode",main,7,[7,8,10,12],
  "Keep repeated observations and put the values in order. The median is the central value or the mean of the two central values. A mode is a value with the highest frequency.",
  ["Scores on six cards","Order 9, 6, 6, 1, 8, 12 to get 1, 6, 6, 8, 9, 12. The third and fourth values are 6 and 8, so the median is 7. The mode is 6 because it appears twice."]);
ask("Order before choosing","Five parcels have masses of 11, 2, 18, 7 and 9 kg. Find the median mass in kilograms.",order,[11,2,18,7,9,-1,0],9,
  "The middle of the original list may be misleading.","In order the masses are 2, 7, 9, 11, 18.","The third of five values is 9 kg.");
ask("Two central numbers","Find the median of 6, 14, 3, 9, 12 and 8.",order,[6,14,3,9,12,8,0],8.5,
  "Mark positions 3 and 4 after sorting.","The order is 3, 6, 8, 9, 12, 14.","The median is (8 + 9) ÷ 2 = 8.5.");
ask("Repeated values matter","A team’s practice scores are 8, 15, 8, 3, 8 and 12. A pupil removes repeated scores before finding the median. What is the correct median with every score included?",order,[8,15,8,3,8,12,0],8,
  "There are six observations, even though there are only four different values.","The ordered scores are 3, 8, 8, 8, 12, 15.","Both middle scores are 8, so the median is 8.");
ask("A value or its frequency?","The numbers of badges earned by six pupils are 1, 4, 4, 3, 4 and 2. What is the modal number of badges?",order,[1,4,4,3,4,2,0],4,
  "The frequency tells you which value to report.","The count of four badges occurs three times. Every other count occurs once.","The frequency is 3 but the mode is 4 badges.");
ask("A tie at the top","Find both modes of 2, 7, 9, 2, 4 and 7. Give the values in either order.",order,[2,7,9,2,4,7,0],[2,7],
  "Count how often each value occurs.","Both 2 and 7 occur twice. Neither 4 nor 9 repeats.","The two modes are 2 and 7.");
ask("No repeated score","The readings are 3, 5, 6, 8 and 11. Which description is correct?",order,[3,5,6,8,11,-1,0],"There is no mode",
  "Is one value more frequent than the others?","Every value occurs exactly once.","There is no mode in this list. The value 6 is the median.",["The mode is 0","The mode is 6","There is no mode"]);
ask("Three answers in order","For the list 2, 10, 2, 5, 6 give the mean, median and mode in that order.",order,[2,10,2,5,6,-1,0],[5,5,2],
  "Use the total, then the middle position, then the frequencies.","The sum is 25, so the mean is 5. The ordered values are 2, 2, 5, 6, 10.","The median is 5 and the mode is 2. Two averages happen to agree.","ordered");

section("Choose a measure and read a key",leaves,7,[14,16,18],
  "Use the mode for a category. Use the median to locate the middle of ordered observations. Use the mean when every value contributes to a shared total. Read a stem-and-leaf key before calculating.",
  ["A decimal key","If 3 | 6 means 3.6, the leaves 2, 6, 6 on stem 3 represent 3.2, 3.6, 3.6. A repeated leaf is a separate observation. The mode of these three readings is 3.6."]);
ask("Plan a club session","Each member chooses a favourite activity. Swim gets 8 votes, Cycle gets 14 and Run gets 11. What is the mode?",votes,[8,14,11],"Cycle",
  "Which activity has the highest count?","14 is the highest frequency.","The modal category is Cycle. The number 14 is its frequency.",["14","Cycle","Run","11"]);
ask("Two popular events","Which activities are modal if Swim gets 13 votes, Cycle gets 9 and Run gets 13? Select all that apply.",votes,[13,9,13],"Swim|Run",
  "Look for every category with the maximum count.","Swim and Run have 13 each. Cycle has fewer.","The two most frequent choices are Swim and Run.",["Swim","Cycle","Run"]);
ask("A water delivery","A grower records the amount of water used each day. Which average, multiplied by the number of days, gives the exact total before rounding?",share,[10,9,18,6,7,0],"Mean",
  "Reverse the operation that divides a total by a count.","The mean is the sum divided by the number of readings.","Multiplying by that count recovers the total. A median or mode need not do this.",["Mode","Mean","Median"]);
ask("The central leaf","The key is 1 | 2 means 12. Stem 1 has leaves 2, 4, 7, 8. Stem 2 has 1, 1, 6. Stem 3 has 2, 5. Find the median.",stem,[35,0],21,
  "There are nine observations. Count to the fifth leaf.","Four leaves lie on stem 1. The next leaf is 1 on stem 2.","The key makes that value 21.");
ask("The key changes","For the same stems 1, 2, 3 with leaves (2, 4, 7, 8), (1, 1, 6) and (2, 5), the key now reads 2 | 1 means 2.1. What is the mode?",stem,[35,1],2.1,
  "Look for a repeated leaf within the same stem.","Only the leaf 1 on stem 2 occurs twice there.","Its value is 2.1. Do not read it as 21 with this key.");
ask("One extra reading","With 2 | 1 meaning 21, a list contains 12, 14, 17, 18, 21, 21, 26 and 32. Add one more 14. Give the median and then the two modes in increasing order.",stem,[14,0],[18,14,21],
  "Include the new reading before locating the middle.","The nine ordered values are 12, 14, 14, 17, 18, 21, 21, 26, 32. The fifth value is 18.","The highest frequency is 2, shared by 14 and 21. Enter 18, 14, 21.","ordered");

section("An unusual observation",main,7,[20,23,26],
  "A very large or small observation contributes fully to the total. The median depends on positions. Investigate an unusual reading before deciding whether it represents the situation you want to describe.",
  ["An expensive repair","Four repair bills are £8, £9, £10 and £73. The mean cost is £25. The median is £9.50. A budget for all four bills needs the total. A description of a typical small repair needs context about the £73 job."]);
ask("An ordinary fifth day","A stall serves 4, 5, 5, 6 and 5 customers in five short sessions. Give the mean and median in that order.",outlier,[5,0],[5,5],
  "Compare the fair share with the middle customer count.","The total is 25, so the mean is 5. The order is 4, 5, 5, 5, 6.","The middle is 5 as well. Enter both values.","ordered");
ask("A festival visit","One session now serves a coach party. The five counts are 4, 5, 5, 6 and 80. Find the mean number of customers per session.",outlier,[80,0],20,
  "The large count belongs in the total for these five sessions.","The first four add to 20. Including the festival gives 100.","The mean for the five sessions is 100 ÷ 5 = 20.");
ask("Where is the middle now?","Find the median and then the mode of 4, 5, 5, 6 and 80.",outlier,[80,0],[5,5],
  "Keep the extreme value when locating the middle.","The list is already ordered. The third value is 5.","The value 5 also occurs more than any other. Both answers are 5.","ordered");
ask("A choice for an ordinary session","For 4, 5, 5, 6 and 80 customers, the 80 occurred during a special festival. Which statement best describes why the median may help when planning an ordinary session?",outlier,[80,1],"It stays near the cluster of four small counts",
  "Compare the positions of the observations with their distances from the rest.","The middle count is 5. The single festival raises the mean to 20.","The median stays within the ordinary cluster. A prediction still needs more representative sessions.",["It deletes the festival observation","It stays near the cluster of four small counts","It predicts exactly how many will come"]);
ask("Can the median move?","From the readings 4, 5, 5, 6, 70 keep the first four fixed. Replace 70 by any whole number from 0 to 80. What must the median be?",outlier,[70,0],5,
  "Consider inserting a number below 4, between 4 and 6, or above 6.","At most two values are below 5. At most two are above 5.","The middle of five values must therefore be 5.");
ask("The smallest possible mean","The five readings are 4, 5, 5, 6 and x, where x is a whole number between 0 and 80 inclusive. What is the smallest possible mean?",outlier,[15,0],4,
  "The mean increases with x.","The fixed total is 20 and the minimum x is zero.","The smallest total, 20, is shared between five readings. The mean is 4.");
ask("A genuine high bill","An unusually high electricity bill is accurate. The manager wants the mean monthly cost over all 12 months. How should this bill be handled?",outlier,[64,1],"Include the verified bill",
  "The question concerns the actual cost of the whole year.","Ignoring one month changes the total and the set of months being studied.","Include the known bill in the sum and divide by 12. Its cause can be explained separately.",["Replace it by the median","Include the verified bill","Discard it because it is high"]);
ask("When a tie appears","Replace x in 4, 5, 5, 6, x by a whole number from 0 to 80. Give both possible x values that produce exactly two modes.",outlier,[5,0],[4,6],
  "A new mode must match the frequency of 5.","The single observations 4 and 6 can each be repeated to occur twice.","Choosing 4 gives modes 4 and 5. Choosing 6 gives modes 5 and 6. No other single replacement creates a tie.");

section("Corrections and missing entries",main,6,[28,31,34],
  "A correction replaces one entry. An addition or deletion changes the count. For the median, restore the order before choosing a new middle.",
  ["Replace or add?","Four scores have mean 12, so the total is 48. Replacing a score of 5 with 9 makes the total 52 and the mean 13. Adding a fifth score of 9 instead gives total 57 and mean 11.4."]);
ask("A missed digit","Five tickets were logged as 4, 5, 5, 6 and 8 units. The last cost should be 18 units. Find the corrected mean.",outlier,[18,0],7.6,
  "Keep the number of tickets at five.","The recorded total is 28. Add the correction of 18 − 8 = 10.","The corrected mean is 38 ÷ 5 = 7.6 units.");
ask("One corrected reading","A weighing error changes the last of 4, 5, 5, 6, 25 to 10. By how much does the mean decrease?",outlier,[25,0],3,
  "Only the change in the sum matters.","The sum falls by 25 − 10 = 15.","With five readings, the mean falls by 15 ÷ 5 = 3.");
ask("Correct the count","The weights 6, 8, 11, 13 and 12 kg have mean 10 kg. A sixth parcel of mass 22 kg was left off the list. Find the mean mass of all six in kilograms.",order,[6,8,11,13,12,22,0],12,
  "The omitted parcel is an extra item.","The old total was 5 × 10 = 50 kg. The new total is 72 kg.","The new count is 6. Divide 72 by 6 to obtain 12 kg.");
ask("A duplicate record","A delivery was recorded twice. From 5, 7, 9, 9, 10, 11 remove one 9. Find the new mean.",order,[5,7,10,11,9,9,0],8.4,
  "Delete one copy and reduce the count.","The six entries total 51. Subtracting 9 gives 42.","There are now five entries. The new mean is 42 ÷ 5 = 8.4.");
ask("Recheck the centre","A sorted sample is 1, 3, 5, 8 and 15. A sixth observation of 4 is included. Find the new median.",order,[1,3,5,8,15,4,0],4.5,
  "Insert 4 in the correct place.","The sorted values are 1, 3, 4, 5, 8, 15.","Average the two central values 4 and 5 to obtain 4.5.");
ask("A corrected majority","The five estimates 12, 8, 8, 9, 12 are checked. The last 12 should be 8. Find the new mode.",order,[12,8,8,9,8,-1,0],8,
  "Rebuild the frequencies after the correction.","After the change, 8 occurs three times, 9 once and 12 once.","The unique mode is 8.");
ask("Which mean is possible?","The first four numbers are 4, 5, 5 and 6. The last is a whole number from 0 to 80. Select all possible means of the five numbers.",outlier,[20,0],"4|9.2|20",
  "Multiply each proposed mean by five and subtract 20.","Means 4, 9.2 and 20 require 0, 26 and 80. They are allowed.","A mean of 3 needs −5 and a mean of 20.1 needs 80.5. Neither is allowed.",["3","4","9.2","20","20.1"]);
ask("One added value","An extra observation is added to 2, 4, 6, 8, 10. The mean does not change. What was the extra value?",order,[2,4,6,8,10,-1,0],6,
  "Find the difference between the required totals.","The original total is 30 and the mean is 6. Six observations with that mean need a total of 36.","The new value is 36 − 30 = 6.");

section("Transform a whole set",main,6,[36,38,41],
  "Adding a fixed amount shifts every reading. Multiplying all readings by a positive number preserves their order. Track the mean, median and mode through the same change.",
  ["Rescale the marks","A quiz has mean 6, median 7 and mode 8. If every mark becomes twice the old mark plus 1, the new mean is 13, median 15 and mode 17. Repeated values still have the same frequencies."]);
ask("Start with the original scale","For 1, 3, 3, 5 and 8 find the mean, median and mode in this order.",shift,[1,0],[4,3,3],
  "Use the total and the middle and repeated values.","20 ÷ 5 = 4 gives the mean.","The middle and the repeated value are both 3.","ordered");
ask("A generous marking rule","Every score in 1, 3, 3, 5 and 8 is increased by 4. What is the new mean?",shift,[1,4],8,
  "The total goes up by 4 for each pupil.","The old mean is 4. The total rises from 20 to 40.","The new mean is 40 ÷ 5 = 8.");
ask("Three times as large","Each of the lengths 1, 3, 3, 5 and 8 is tripled. Find the new median and mean in that order.",shift,[3,0],[9,12],
  "Multiplication by 3 preserves order.","The old median is 3 and the old mean is 4.","The new median is 9 and the new mean is 12.","ordered");
ask("Change the origin","The observations 1, 3, 3, 5 and 8 are expressed relative to 6 by subtracting 6 from each. What is the new mode?",shift,[1,-6],-3,
  "The repeated observation moves too.","The original mode is 3. It occurs twice.","After shifting, 3 − 6 = −3 occurs twice and all other values are different.");
ask("Two stages","Each number in 1, 3, 3, 5 and 8 is multiplied by 4 and then reduced by 7. Find the new mean.",shift,[4,-7],9,
  "Apply the operations to the original mean in the stated order.","The mean starts at 4. After multiplying it becomes 16.","The final mean is 16 − 7 = 9.");
ask("Work backwards through a rule","A machine reports 3 times a measurement plus 2. The median of the reports is 11. What was the median of the original readings?",shift,[3,2],3,
  "Reverse the addition before the multiplication.","The rule preserves order, so ~3m+2=11~ for the original median m.","~m=(11-2)/3=3~.");
ask("Same mean, different story","Which list has the same mean as 1, 3, 3, 5, 8 but a different median?",shift,[1,0],"2, 2, 4, 5, 7",
  "A matching five-value list must total 20.","2, 2, 4, 5, 7 totals 20 and has median 4. The original median is 3.","The list starting with 0 totals 20 but still has median 3. The one starting with 4 totals 25.",["0, 2, 3, 6, 9","2, 2, 4, 5, 7","4, 4, 5, 6, 6"]);

section("Recover the missing value",main,7,[43,45,46],
  "Total = count × mean. Work out the total needed for the complete group. Subtract the known total. Check that the answer makes sense in context.",
  ["An extra round","A player averages 14 points over three rounds. To average 16 after four rounds needs 64 points. The first three gave 42, so the last score must be 22."]);
ask("One unreadable score","The mean of five quiz scores is 11. The four readable scores are 7, 8, 12 and 13. Find the missing score.",gap,[5,11,10],15,
  "Find the target total for all five scores.","Five scores total 5 × 11 = 55. The four known scores sum to 40.","The missing score is 55 − 40 = 15.");
ask("Training sessions","A runner covers an average of 7 km over six sessions. The average after a seventh is 8 km. How many kilometres did the runner cover in the seventh session?",gap,[7,8,7],14,
  "The old and new means belong to different counts.","The old total is 6 × 7 = 42 km. The new total is 7 × 8 = 56 km.","The seventh distance is 56 − 42 = 14 km.");
ask("A target beyond reach","A pupil has an average of 16 over four tests. The fifth test is marked out of 20. Which statement about a target mean of 17 is correct?",gap,[5,17,16],"It would require 21, above the limit",
  "Compare the needed fifth score with the maximum.","The target total is 85. The earned total is 64.","The required score is 21. Even 20 would give a mean of only 16.8.",["A score of 17 is enough","A score of 20 reaches the target","It would require 21, above the limit"]);
ask("A parcel is removed","Ten parcels have a mean mass of 12 kg. After one parcel is removed the remaining nine average 11 kg. What is the mass of the removed parcel in kilograms?",gap,[10,12,11],21,
  "Reconstruct the original and remaining totals.","The original total is 10 × 12 = 120 kg. The remaining total is 9 × 11 = 99 kg.","The mass removed is 120 − 99 = 21 kg.");

section("Combine groups of different sizes",main,7,[47,48,50],
  "Recover the total for each group separately. Add the totals and divide by the combined count. Check that the answer is between the two means and closer to the mean of the larger group when the means differ.",
  ["Two queues","Four people waited a mean of 3 minutes and eight waited a mean of 9 minutes. The combined wait was 4 × 3 + 8 × 9 = 84 minutes. Divide by 12 people to obtain 7 minutes each."]);
ask("Two groups of readers","Eight pupils read a mean of 6 books each. Twelve other pupils read a mean of 11 each. Find the combined mean number of books per pupil.",pool,[8,6,12,11],9,
  "Give each pupil the same weight in the calculation.","The totals are 48 and 132. The combined total is 180 books.","Divide by 8 + 12 = 20 pupils. The mean is 9 books.");
ask("Two busy days","On Friday 15 orders have mean cost £18. On Saturday 25 orders have mean cost £30. What is the mean cost in pounds of all the orders?",pool,[15,18,25,30],25.5,
  "Saturday has more orders, so expect a result above £24.","The total is 15 × 18 + 25 × 30 = 270 + 750 = £1020.","Divide by 40 orders to get £25.50.");
ask("When can we average the means?","Both groups are non-empty. In which cases is the simple average of their two exact means guaranteed to give the combined mean? Select all that work.",pool,[10,8,10,14],"Equal group sizes|Identical group means",
  "Try changing the size of only one group.","Equal counts give equal weights. If the means are identical, every weighting gives that same mean.","A difference of one person still creates unequal weights. Equal ranges do not force equal group means.",["Equal group sizes","Identical group means","Sizes differ by one","Equal ranges"]);
ask("Recover the second mean","Nine pupils have a mean score of 12. After six more pupils join, the overall mean is 16. What is the mean score of the six new pupils?",pool,[9,12,6,16],22,
  "Subtract the first group’s total from the combined total.","All 15 scores sum to 240. The first nine sum to 108, leaving 132.","The new group has six scores, so its mean is 132 ÷ 6 = 22. Check by changing Mean B in the model.");

section("Exit · state the reason",main,6,[51,52,53],
  "Identify the purpose and the observations that belong in each calculation. Check your answer by ordering the list or rebuilding the total.");
ask("Exit · typical journey","Five journeys take 11, 12, 12, 13 and 95 minutes. The long journey involved an exceptional road closure. What is the median journey time in minutes?",order,[11,12,12,13,95,-1,0],12,
  "Order all five times, including the delayed one.","The third observation is the middle one.","The median is 12 minutes. The exceptional journey is still in the list.");
ask("Exit · equal shares","A set of six readings has mean 15. Five of them have mean 14. Find the sixth reading.",gap,[6,15,14],20,
  "Find both totals first.","The six readings sum to 90. The five sum to 70.","The remaining reading is 90 − 70 = 20.");
ask("Exit · join the groups","A team of 5 takes a mean of 16 seconds each and a team of 15 takes a mean of 12 seconds each. Find the mean time in seconds across the 20 people.",pool,[5,16,15,12],13,
  "Multiply each time by its own count.","The total is 5 × 16 + 15 × 12 = 80 + 180 = 260 seconds.","260 ÷ 20 = 13 seconds. The larger group has more influence.");

export const averagesDeck=assemble(course[59],groups,cards,{model:outlier,seed:[25,0]},{
  hook:"Four sessions have 4, 5, 5 and 6 visitors. The fifth has 25. Which single number would you give a volunteer planning an ordinary session? Would you give the same number to someone sharing the total workload?",
  objective:"Calculate and choose means, medians and modes. Test the effect of a changed value and use totals to solve missing-value and combined-group problems.",
  success:"I can justify my choice of average, include zeros and repeats, read a stem key and recover the correct count when groups change.",
  codes:"C9.2 / E9.2 · C9.3 / E9.3 · C9.4 / E9.4",
  homework:"Create two five-number lists with the same mean and different medians. Include one repeated value. Replace the largest reading by a much larger value and explain which averages move. Check by pooling the two original lists.",
  examples,
  notes:[
    ["Mean","Add all the readings and divide by the count. Include zero values. A decimal mean is possible for whole-number counts."],
    ["Median","Order the list with repeats. Take the middle value or average the two middle values. For a stem-and-leaf diagram read the key first."],
    ["Mode","Report the most frequent value or category. There may be a tie. A list with no repeated value has no mode."],
    ["Choice","Extreme values can move the mean substantially. Investigate the context. An unusual value may be a valid observation."],
    ["Totals","Multiply each mean by its own count. Add group totals and divide by the combined count. For a missing value take the difference of the two relevant totals."]
  ]
});
