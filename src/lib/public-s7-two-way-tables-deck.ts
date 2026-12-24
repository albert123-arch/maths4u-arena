import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-sorting-tables",collect="lower-0862-s7-collecting-data",average="lower-0862-s7-averages-range";

section("Warm-up · read the scale",reader,8,[1,5,8,12,14],"Read the labels before comparing heights. Explain the difference between a count and a number of scale steps.",
  ["A step need not mean one","A bar reaching seven steps on a scale marked 0, 4, 8 and so on represents 28 pupils. A gap of three steps between bars means a difference of 12 pupils."]);
ask("After-school clubs","Five club bars A to E reach 3, 7, 4, 6 and 5 steps. Each step means 2 pupils. Give the counts for A, B and E in order.","s7BarScale",[3,7,4,6,5,2,0],[6,14,10],
  "Read how much a single step represents.","Multiply 3 and 7 by two for A and B.","E reaches five steps, giving 10 pupils.","ordered");
ask("Two clubs together","In a chart for clubs A to E, the bars reach 4, 6, 9, 5 and 8 steps of 3 pupils. Each pupil joins one club. Give the counts in C and D, then their combined count.","s7BarScale",[4,6,9,5,8,3,0],[27,15,42],
  "Each bar height must be tripled.","C has 27 and D has 15 pupils.","The groups are separate, so adding gives 42.","ordered");
ask("Spread of club sizes","A to E have heights of 5, 10, 3, 4 and 7 steps, with 4 pupils per step. Give the highest count, lowest count and difference.","s7BarScale",[5,10,3,4,7,4,0],[40,12,28],
  "Compare the longest bar with the shortest.","The extremes are 40 and 12.","The seven-step gap represents 28 pupils.","ordered");
ask("Office chart","Bars A to E show 6, 2, 7, 3 and 5 steps of 5 employees. Give the counts for B and C, then the increase needed for B to equal C.","s7BarScale",[6,2,7,3,5,5,0],[10,35,25],
  "Subtract only after you know the counts.","Two steps mean ten and seven steps mean 35.","The increase is 25 employees.","ordered");
ask("Restore the labels","The scale is missing from an employee chart. A bar of six steps represents 24 people. Give the number per step, then the counts for bars of 8 and 11 steps.","s7BarScale",[6,8,11,7,9,1,0],[4,32,44],
  "Divide the known count by its number of steps.","One step represents four employees. Change the scale in the model to check.","Eight and eleven steps represent 32 and 44.","ordered");
ask("A shortened week","A chart shows the number of employees on site each day, in steps of 10. The five heights are 7, 8, 6, 5 and 4 steps. Give the Monday and Friday counts and the difference.","s7BarScale",[7,8,6,5,4,10,0],[70,40,30],
  "A is Monday and E is Friday.","Monday shows 70 employees and Friday shows 40.","The difference is 30. The sum would count some people more than once.","ordered");
ask("Lost property","Bars for five separate boxes show 2, 5, 3, 4 and 6 steps of 3 items. Give the total number of steps and total number of items.","s7BarScale",[2,5,3,4,6,3,0],[20,60],
  "Every box uses the same scale.","The heights add to 20 steps.","Three items per step give 60 items.","ordered");
ask("Recycling count","Containers A to E have 4, 7, 6, 3 and 5 steps on a scale of 8 cans per step. Give the number in A plus D and the number in B. Compare them.","s7BarScale",[4,7,6,3,5,8,0],[56,56],
  "Compare the total heights before multiplying.","Four plus three gives seven steps, the same as B.","Both counts are 56.","ordered");
ask("Replace a label","A chart shows 45, 15, 30, 20 and 55 items. One step represents 5 items. How many steps do the first, third and last bars need?","s7BarScale",[9,3,6,4,11,5,0],[9,6,11],
  "Work backwards from a count to a height.","Divide 45 and 30 by five for nine and six steps.","The last bar needs eleven steps.","ordered");
ask("An empty box","Five packaging lines A to E produce 8, 0, 6, 2 and 4 steps of 6 boxes each. Give B's count, the total and how many lines produced at least 24 boxes.","s7BarScale",[8,0,6,2,4,6,0],[0,120,3],
  "At least includes equality.","B produces zero. Twenty steps give 120 boxes.","Four steps or more qualify, so A, C and E count.","ordered");
ask("Skateboard orders","The five colours A to E have orders shown by 2, 4, 8, 4 and 6 steps of 5 boards. Give the order for C, the total for B and D together and the overall total.","s7BarScale",[2,4,8,4,6,5,0],[40,40,120],
  "Read eight steps for C. Then combine the two equal bars.","C accounts for 40 and B and D together account for 40.","All 24 steps give 120 boards.","ordered");
ask("Change the scale","A stock chart shows 12, 8, 6, 2 and 4 steps, each worth 2 boards. Redraw with 4 boards per step. Give the new heights in steps for the first three bars.","s7BarScale",[12,8,6,2,4,2,0],[6,4,3],
  "The counts are unchanged. Each new step carries twice as much.","The first three counts are 24, 16 and 12.","Divide by four to obtain six, four and three steps.","ordered");
ask("Meet a target","Five skate shops sell 3, 4, 5, 7 and 8 steps of 4 boards. Give total sales, the extra sales needed to reach 120 and that gap in scale steps.","s7BarScale",[3,4,5,7,8,4,0],[108,12,3],
  "First combine all five counts.","There are 27 steps, so 108 boards were sold.","Another 12 boards, or three steps, are needed.","ordered");
ask("Read a comparison","A board chart has a common zero. A reaches six steps and B reaches nine steps of 4 boards each. Which statements follow?","s7BarScale",[6,9,4,8,5,4,0],"B has 12 more boards than A.|A has two thirds as many as B.",
  "Compare 24 with 36.","The difference is 12 boards. The ratio is 24 to 36, or 2 to 3.","A gap of three steps is larger than a gap of three boards.",
  ["B has 3 more boards than A.","B has 12 more boards than A.","A has two thirds as many as B.","B has twice as many as A."]);
ask("Stock and sales","The bars show numbers of skateboards in stock at noon. Shops A to E have 15, 21, 6, 12 and 24 boards. Which claim could the chart alone support?","s7BarScale",[5,7,2,4,8,3,0],"Shop E has the most boards at noon.",
  "Check what is actually measured.","Shop E has eight steps, more than any other stock count.","The chart does not give sales or explain why the stocks differ.",
  ["Shop E has the most boards at noon.","Shop E has sold the most boards.","Shop C has the fewest customers."]);

section("Warm-up · parts and summaries",average,8,[16,19,20,22,24],"Read parts of the same whole. Compare a typical value with the spread of the readings.",
  ["Keep the groups separate","A survey has 40 replies. A quarter means 10 replies and half means 20. If every person chooses exactly one option, the counts add to 40. When people can choose more than one, check the overlap before adding."]);
ask("Book choices","A pie chart of 40 single votes has counts A 20, B 15 and C 5. Give the percentages for A and C.","chartPie",[20,15,5],[50,12.5],
  "Twenty out of forty is a half.","A represents 50%. C represents five out of forty, or one eighth.","One eighth of 100% is 12.5%.","ordered");
ask("A whole circle","A pie chart uses 12, 8 and 4 responses. Give the total responses and the angles for the first and second sectors in degrees.","chartPie",[12,8,4],[24,180,120],
  "A complete turn has 360 degrees.","A total of 24 responses makes each one worth 15°.","Multiply by 12 and eight to get 180° and 120°.","ordered");
ask("A quarter of the votes","Groups A, B and C receive 18, 9 and 9 votes. What fraction of all votes belongs to B?","chartPie",[18,9,9],"1/4",
  "Include every group in the denominator.","There are 36 votes and nine belong to B.","Reduce nine over 36 to one quarter.");
ask("Can the counts form one pie?","Which questionnaire guarantees one non-overlapping category for every pupil?","chartPie",[15,12,3],"Choose your main journey today from walk, ride or other. Tick one.",
  "Pie sectors need to partition a whole.","One main answer per pupil with an other option gives separate categories.","A question allowing several ticks can count one pupil twice.",
  ["Tick every club you attend.","Choose your main journey today from walk, ride or other. Tick one.","Choose all the sports you like."]);
ask("Find the median","The numbers of returns on five days are 7, 2, 9, 4 and 3. Give the median and range.","s7BarScale",[7,2,9,4,3,1,0],[4,7],
  "Order the five counts.","The ordered values are 2, 3, 4, 7, 9. The middle is four.","The range is nine minus two, or seven.","ordered");
ask("A usual score","The five scores are 6, 9, 6, 5 and 4. Give the mode, median and mean in order.","s7BarScale",[6,9,6,5,4,1,0],[6,6,6],
  "Use frequency, position and the total separately.","Six occurs twice and is the middle of 4, 5, 6, 6, 9.","The total is 30. Divide by five for a mean of six.","ordered");
ask("An unusual wait","Wait times in minutes are 2, 2, 3, 1 and 12. Give the mean, median and range. Which average better describes the four short waits?","s7BarScale",[2,2,3,1,12,1,0],[4,2,11],
  "Compare the middle value with the mean after including the long wait.","The total is 20 and the mean is four. The ordered middle is two. The range is eleven.","The median of two is close to all four short waits. The 12-minute wait pulls the mean upwards.","ordered");
ask("A corrected entry","Five counts are 4, 5, 8, 7 and 11. The last count should be 6. Give the old mean, new mean and new median.","s7BarScale",[4,5,8,7,11,1,0],[7,6,6],
  "The correction reduces the total by five.","The total falls from 35 to 30, so the mean falls from seven to six.","The corrected order is 4, 5, 6, 7, 8 with median six.","ordered");
ask("Symmetry survey","Five designs have 1, 2, 4, 2 and 1 lines of symmetry. Select every true statement.","s7BarScale",[1,2,4,2,1,1,0],"The range is 3.|The median is 2.|There are two modes.",
  "Order the values and count how often each occurs.","The order is 1, 1, 2, 2, 4. The middle is two and the range is three.","One and two each appear twice, so they are joint modes.",
  ["The range is 3.","The median is 2.","The mean is 4.","There are two modes."]);

section("Two groups can overlap",reader,8,[25,27,29,30,31],"Count each person once, then decide which two labels describe a cell.",
  ["From regions to cells","Of 25 pupils, 12 play chess and 9 sing. Four do both. The disjoint groups are 8 chess only, 4 both, 5 singing only and 8 neither. These are also the four inside cells of a yes or no table for the two activities."]);
ask("Art and band","There are 9 art-only pupils, 4 who do both, 6 band-only and 5 who do neither. Give the art total, band total and class size.","peVenn",[9,4,6,5,1],[13,10,24],
  "The overlap belongs to both club totals.","Art has 9 plus 4 and band has 6 plus 4.","The class has ~9+4+6+5=24~ pupils. Add the middle only once for this count.","ordered");
ask("Read the centre","Of 30 pupils, 16 play chess, 13 play tennis and 5 do both. Give chess only, tennis only and neither.","peVenn",[11,5,8,6,4],[11,8,6],
  "Remove the five shared members from each total.","Chess only has 11 and tennis only has eight.","The union has 24, leaving six in neither club.","ordered");
ask("Recover the overlap","Of 28 children, 17 swim, 15 cycle and 4 do neither. Give the number who do at least one and the number who do both.","peVenn",[9,8,7,4,2],[24,8],
  "Count those in the circles before comparing the two totals.","Subtract four from 28 for 24 in at least one.","Adding 17 and 15 counts the overlap twice. The extra eight are in both.","ordered");
ask("Exactly one activity","There are 8 pupils in A only, 7 in both A and B, 12 in B only and 3 outside. Give the count doing exactly one, then the count doing at least one.","peVenn",[8,7,12,3,3],[20,27],
  "Exactly one excludes the middle.","Eight plus twelve gives 20 in just one activity.","Add the seven shared members to get 27 in at least one.","ordered");
ask("Write the four cells","A class of 32 has 20 readers, 15 runners and 9 who are both. Give readers only, both, runners only and neither, in that order.","peVenn",[11,9,6,6,2],[11,9,6,6],
  "The first three cells together give the number in the circles.","There are 11 readers only, nine in both and six runners only.","Those make 26 pupils. Six remain outside both groups.","ordered");
ask("What is one cell?","Daily observations are grouped by morning or afternoon and by temperature below 20°C or at least 20°C. Where does a 20°C reading at 3 pm go?","s7TravelTable",[7,5,3,9,0,0],"Afternoon and at least 20°C",
  "Use the time for a row and the temperature for a column. The travel model shows the same two-label structure.","Three in the afternoon selects the afternoon row.","Exactly 20 is included in at least 20. The reading belongs to just one cell.",
  ["Morning and below 20°C","Afternoon and below 20°C","Afternoon and at least 20°C","Both afternoon cells"]);
ask("Team and travel","Every pupil in a race belongs to Red or Blue and walks or rides. Red has 8 walkers and 6 riders. Blue has 5 walkers and 9 riders. Give the Red total, all walkers and all pupils.","s7TravelTable",[8,6,5,9,0,0],[14,13,28],
  "Read one row and one column, then add both row totals.","Red has 14 pupils and the walk column contains 13.","Both teams have 14, giving 28 altogether.","ordered");

section("Recover the missing entries",reader,15,[32,34,36,38,40,42,44],"Complete a table with two teams, Red and Blue, and two travel methods, walk and ride. Each pupil is counted once. Check across and down.",
  ["Start with the shortest gap","Red has 18 pupils, of whom 11 walk. So 7 ride. If 16 ride altogether, Blue has 9 riders. Verify the Blue row independently with its team total. A zero is a real count, while a blank still needs to be found."]);
ask("One empty cell","Red has 20 pupils, including 13 walkers. Blue has 9 walkers and 8 riders. Give Red riders, total riders and the grand total.","s7TravelTable",[13,7,9,8,2,0],[7,15,37],
  "Complete the Red row first.","Subtract 13 from 20 to get seven Red riders. Add eight Blue riders for 15.","The two team totals give 20 plus 17, or 37.","ordered");
ask("Start with the column","Of 26 walkers, 15 are Red. Red has 5 riders and Blue has 12 riders. Give Blue walkers, Blue total and all riders.","s7TravelTable",[15,5,11,12,3,0],[11,23,17],
  "Both teams together make the walk column.","There are 11 Blue walkers, so 23 pupils in Blue.","There are 17 riders in the two teams together.","ordered");
ask("Use both margins","There are 45 pupils. Red has 24 pupils and Blue has 14 riders. If 17 pupils walk, give the Blue total, Blue walkers and Red walkers.","s7TravelTable",[10,14,7,14,3,0],[21,7,10],
  "First find Blue's row total.","Blue has 21 pupils and 14 ride, so seven walk.","Subtract seven from the 17 walkers for ten Red walkers.","ordered");
ask("Totals first","In a survey of 40 pupils, 18 walk and 22 belong to Red. Nine of Red walk. Give Red riders, Blue walkers and Blue riders.","s7TravelTable",[9,13,9,9,4,0],[13,9,9],
  "Subtract nine from each total that includes Red walkers.","Red has 13 riders and Blue has nine walkers.","Blue has 18 pupils, so nine ride.","ordered");
ask("A zero is possible","All 12 Red pupils walk. The survey has 30 pupils and 17 walkers. Give Red riders, Blue walkers and Blue riders.","s7TravelTable",[12,0,5,13,2,0],[0,5,13],
  "All twelve are already in the walk cell.","Red has no riders. Five more walkers are Blue.","All 13 riders belong to Blue.","ordered");
ask("A different layout","The rows now show travel. Of 16 walkers, 6 are Blue. Of 19 riders, 8 are Red. Give Red walkers, Blue riders and the Red total.","s7TravelTable",[10,8,6,11,1,1],[10,11,18],
  "Read the row label before the column label.","The walker row gives ten Red pupils. The rider row gives eleven Blue pupils.","The Red column contains ten and eight for a total of 18.","ordered");
ask("Compare two routes","Red has 17 walkers and 9 riders. Blue has 10 walkers and 18 riders. Give the walker total, rider total and difference between the two totals.","s7TravelTable",[17,9,10,18,0,0],[27,27,0],
  "Compare the columns for the whole survey.","The walker total is 17 plus 10. The rider total is nine plus 18.","Both equal 27 even though the two teams differ. The difference is zero.","ordered");
ask("Repair a copied total","Red's row reads 14 walk, 6 ride. Blue's reads 9 walk, 11 ride. A copied note says there are 26 walkers. Give the correct walker total, how much too high the note is, and all pupils.","s7TravelTable",[14,6,9,11,0,0],[23,3,40],
  "Use the four inside counts.","There are 23 walkers, so the note is three too high.","The teams each have 20 pupils, giving 40 altogether.","ordered");
ask("Two checks on one answer","Blue has 23 pupils, of whom 8 ride. There are 29 walkers overall and Red has 14 walkers. Find Blue walkers from the row, from the column and finally the number of Blue riders plus Red walkers.","s7TravelTable",[14,7,15,8,3,0],[15,15,22],
  "The first two answers should agree.","Blue has ~23-8=15~ walkers. The walk column gives ~29-14=15~ as well.","The other two specified groups are separate, so their combined count is ~8+14=22~.","ordered");
ask("Spot the impossible table","There are 18 Red pupils in a survey. Which proposed Red row is impossible?","s7TravelTable",[11,7,6,10,0,0],"12 walk and 7 ride",
  "The two cells must add to the row total.","Eleven and seven work. Six and twelve also work.","Twelve and seven make 19. That row counts one too many.",
  ["11 walk and 7 ride","12 walk and 7 ride","6 walk and 12 ride"]);
ask("What can you recover?","You know that 18 are Red, 12 are Blue and 10 walk. What can you find without any inside cell? Select all definite answers.","s7TravelTable",[6,12,4,8,0,0],"30 pupils altogether|20 riders",
  "The model shows one possible filling. Try moving one walker from Red to Blue and exchanging one rider.","Team totals give 30, of whom 20 ride.","Red could have six walkers or five, for example. Its exact walk count is not fixed by the margins.",
  ["30 pupils altogether","Exactly 6 Red walkers","20 riders","Exactly 8 Blue riders"]);
ask("Update the table","Before two late arrivals, Red counts are 7 walk and 8 ride. Blue counts are 9 walk and 6 ride. Both arrivals are Blue riders. Give the new Blue total, rider total and grand total.","s7TravelTable",[7,8,9,6,0,0],[17,16,32],
  "Edit just the Blue ride count in the model.","Blue riders increase from six to eight. The Blue total becomes 17.","Riders increase to 16 and all pupils to 32.","ordered");
ask("Move one entry","A table has Red 10 walk and 8 ride, Blue 6 walk and 12 ride. One Blue rider was actually a Blue walker. Give corrected walkers, corrected riders and the grand total.","s7TravelTable",[10,8,6,12,0,0],[17,19,36],
  "Add to one cell and subtract from the other.","The walk total rises from 16 to 17. The rider count falls from 20 to 19.","The same 36 pupils are still in the survey.","ordered");

section("Interpret the evidence",collect,15,[45,46,48,50,52,54,55],"Decide which total belongs in a comparison. Distinguish what the sample shows from a prediction about a wider group.",
  ["More pupils or a bigger share?","Twelve of 30 Red pupils walk, compared with nine of 15 Blue pupils. Red has more walkers, yet the shares are 40% and 60%. Compare the shares when the question asks which team is more likely to walk."]);
ask("Compare different team sizes","In one sample Red has 18 walkers and 12 riders. Blue has 12 walkers and 3 riders. Which team has the greater share of walkers?","s7TravelTable",[18,12,12,3,0,0],"Blue",
  "Use each team's own total.","Red's share is 18 out of 30, or 60%. Blue's is 12 out of 15, or 80%.","Blue has the larger share even with fewer walkers.",["Red","Blue","The shares are equal"]);
ask("A fair comparison","A report compares walking in two teams. Which question uses the total of the Red row as its denominator?","s7TravelTable",[9,6,11,14,0,0],"What fraction of Red walk?",
  "Find the group named after the word of.","A fraction of Red uses every Red pupil as the whole.","A fraction of walkers uses the walk column. A fraction of the survey uses the grand total.",
  ["What fraction of walkers belong to Red?","What fraction of Red walk?","What fraction of all pupils belong to Red?"]);
ask("Share within a row","There are 21 Red walkers and 7 Red riders. What fraction of Red pupils walk?","s7TravelTable",[21,7,8,6,0,0],"3/4",
  "Use only the Red row.","The row total is 28, so the fraction is 21 out of 28.","Divide numerator and denominator by seven to get three quarters.");
ask("Share within a column","Red has 12 riders and Blue has 8 riders. What percentage of riders are Blue?","s7TravelTable",[7,12,11,8,0,0],40,
  "Use all riders as the whole.","There are 20 riders in the column.","Eight out of 20 is 40%.");
ask("Share of the survey","There are 50 pupils in all. Exactly 13 are Blue walkers. What percentage of all pupils are Blue walkers?","s7TravelTable",[12,15,13,10,0,0],26,
  "Use the grand total for all pupils.","The fraction is 13 out of 50.","Double the two numbers to get 26 out of 100.");
ask("Count an overlap once","Among 42 pupils, 18 are Red and 25 walk. Of those who walk, 11 are Red. How many are Red or walk, including pupils who do both?","s7TravelTable",[11,7,14,10,0,0],32,
  "Which inside cell belongs to both totals?","Adding 18 and 25 counts the 11 Red walkers twice.","Subtract one copy of 11 from 43 for 32.");
ask("Neither condition","Red has 9 walkers and 12 riders. Blue has 7 walkers and 16 riders. How many are neither Red nor walkers?","s7TravelTable",[9,12,7,16,4,0],16,
  "Being outside Red means being Blue.","Anyone who does not walk must be a rider in this survey.","The required group is Blue riders, with 16 pupils.");
ask("Check a prediction","A teacher predicts that more than half of 48 pupils walk. The survey records 15 Red walkers and 9 Blue walkers. Which conclusion follows?","s7TravelTable",[15,8,9,16,0,0],"Exactly half walk, so the prediction fails for this group.",
  "More than half is a strict comparison.","The walk column contains 24 pupils.","Half of 48 is 24. Equality is not enough for the prediction.",
  ["Exactly half walk, so the prediction fails for this group.","More than half walk because 15 is greater than 9.","Fewer than half walk."]);
ask("What is certain?","In one survey Red has 12 walk and 8 ride. Blue has 10 walk and 10 ride. Which statements are supported?","s7TravelTable",[12,8,10,10,0,0],"Red has more walkers than Blue.|Both teams have 20 pupils.",
  "Use the recorded counts only.","Twelve exceeds ten. Both rows total 20.","There is no record of other weeks or a reason for the difference.",
  ["Red has more walkers than Blue.","Both teams have 20 pupils.","Red always walks more every week.","Blue pupils live further away."]);
ask("A sample at the gate","A pupil asks only people arriving at the cycle gate and finds 18 riders among 20 arrivals. Why might this be a poor estimate for the whole school?","s7TravelTable",[1,9,1,9,0,0],"The gate may attract more riders than other entrances.",
  "Think about which pupils had a chance to be asked.","The count is accurate for the 20 people interviewed.","The chosen gate may miss many walkers, so 90% could be too high for the school.",
  ["The counts must be wrong.","A two-way table cannot include riders.","The gate may attract more riders than other entrances."]);
ask("Plan a better table","You want to compare how Red and Blue travel on a typical school day. Which plan gives the best evidence?","s7TravelTable",[13,7,10,10,0,0],"Sample both team lists at random and record one main method per pupil.",
  "A useful sample covers both teams and records comparable answers.","A sample from both lists avoids relying on one gate or one friendship group.","Ask the same question about a typical day. Record each pupil once and check the team totals.",
  ["Ask only Red pupils who walk.","Sample both team lists at random and record one main method per pupil.","Ask friends to name every method and count every answer as a new pupil."]);

section("Exit · check both directions",reader,6,[56,57,58],"Recover a missing cell, select the denominator and judge a claim.");
ask("Exit · missing riders","There are 36 pupils. Red has 16, including 10 walkers. Blue has 9 walkers. Give Red riders, Blue riders and the total number of riders.","s7TravelTable",[10,6,9,11,4,0],[6,11,17],
  "Blue has 20 pupils.","Subtract ten from 16 and nine from 20 to find six and eleven riders.","The two counts add to 17. Check by subtracting 19 walkers from 36.","ordered");
ask("Exit · choose the whole","There are 9 walkers in Red and 6 walkers in Blue. What percentage of walkers are Red?","s7TravelTable",[9,11,6,14,0,0],60,
  "Use the walk column.","Of 15 walkers, nine are Red.","Nine fifteenths is three fifths or 60%.");
ask("Exit · justify a claim","Red has 8 walkers among 10 pupils. Blue has 12 walkers among 20 pupils. Which conclusion is correct?","s7TravelTable",[8,2,12,8,0,0],"Blue has more walkers, but Red has a greater share walking.",
  "Compare both the numbers and their fractions of the team.","Twelve walkers exceed eight, but 12 out of 20 is 60%.","Eight out of ten is 80%, so Red has the greater share.",
  ["Blue has the greater share because 12 exceeds 8.","Blue has more walkers, but Red has a greater share walking.","Both teams have the same share."]);

export const twoWayTablesDeck=assemble(lowerLessons[81],groups,cards,{model:"s7TravelTable",seed:[11,7,8,9,2,0]},{
  hook:"Can a team have fewer walkers and still have a larger share of pupils walking? Decide what a fair comparison would use.",
  objective:"Read scales and overlapping groups, construct two-way tables, verify missing entries and justify comparisons from a sample.",
  success:"I can identify a cell by two labels, check totals in both directions and explain which group belongs in the denominator.",
  codes:"7Ss.03 · 7Ss.05 · 7Ss.04 · 7Ss.01",
  homework:"Make a two-way table of 24 imaginary pupils in two teams using two travel methods. Arrange for the team with fewer walkers to have a higher percentage walking. Hide a count and write two checks for it.",
  examples,notes:[
    ["Scale","Multiply the number of steps by the value of one step."],
    ["Intersection","An inside cell matches both a row and a column label."],
    ["Totals","All row totals add to the same grand total as all column totals."],
    ["Missing cell","Subtract the other entries from a known row or column total. Check in the other direction."],
    ["Shares","Choose the group you are comparing within before forming a fraction."],
    ["Evidence","Explain who was asked. A difference in a sample does not establish a cause."]
  ]
});
