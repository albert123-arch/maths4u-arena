import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {OrganisingModel} from "./public-organising-tools";
import type {CollectingModel} from "./public-collecting-tools";

const {groups,cards,examples,section,ask}=lessonCards<OrganisingModel|Extract<CollectingModel,"dataTwoWay"|"dataCompare">>();
const data="statistics-data-and-tables",frequency="statistics-frequency-tables",leaves="statistics-stem-and-leaf";
const visits="The 20 slips read ABACB BACAA CCABB ABACB. ";
const times="The times in minutes are 2, 5, 8, 9, 10, 10, 12, 14, 15, 16, 18, 19, 20, 22, 25, 29. ";

// 1–6
section("Make a reliable tally",data,4,[1,4],"Read each response once, keep a tally and check it against the number of records.",
  ["One mark per response","For A, B, A, A, B, C the three frequencies are 3, 2 and 1. Their sum is six. A fifth mark in any row should cross its first four strokes."]);
ask("First ten slips",visits+"Take the first ten only. Enter the frequencies for A, B and C in that order.","orgTally",[1],[5,3,2],
  "Advance one slip at a time. Stop after the second block of five.","The first block contains two As, two Bs and one C. The second adds three As, one B and one C.","This gives 5, 3 and 2, totalling ten.","ordered");
ask("Complete the tally",visits+"How many B responses are in the whole stack?","orgTally",[10],7,
  "Work through all four blocks.","The numbers of Bs in the four blocks are 2, 1, 2 and 2.","These add to 7. A tally of seven has one complete group of five and two more marks.");
ask("Read the crossing mark","A row contains four upright strokes crossed by a fifth stroke and three further upright strokes. What is its frequency?","orgTally",[20],8,
  "The diagonal stroke is itself one response.","The crossed bundle represents five responses.","Five plus three gives eight.");
ask("Check the grand total",visits+"A report lists A 8, B 7, C 4. Which frequency must increase by one to match the raw slips?","orgTally",[19],"C",
  "The total is one short. Check the row counts against the original sequence.","The block counts for C are 1, 1, 2 and 1, giving five Cs.","A and B already have the correct counts. C must increase from four to five.",["A","B","C"]);
ask("Remove a duplicate","The final B in a stack with A 8, B 7 and C 5 is a duplicate entry. Give the corrected number of genuine responses.","orgTally",[20],19,
  "Remove one item, not the whole category.","The corrected counts are 8, 6 and 5.","There are ~8+6+5=19~ genuine responses.");
ask("A different ordering","An assistant sorts the same twenty response slips into alphabetical order. Which feature must stay unchanged?","orgTally",[20],"The frequency of every letter",
  "Reordering moves the slips without replacing any.","The first and last letters can change when the order changes.","Each category still contains exactly the same entries.",["The first ten letters","The frequency of every letter","The last letter","The position of every C"]);

// 7–11
section("Check a survey claim",frequency,4,[7,10],"Turn counts into proportions. Distinguish the largest category from a majority.",
  ["More than half","Nine out of twenty can be the largest group, but a strict majority of twenty requires at least eleven."]);
ask("Largest or majority?","A vote gives A 8, B 7 and C 5. Which statement is justified?","orgTally",[20],"A is most frequent but has no majority",
  "Compare the leading frequency first with the other groups and then with half the total.","A has more votes than B or C separately. Half of twenty is ten.","Eight is less than ten. A is the mode but does not have a majority.",["A has a majority","A is most frequent but has no majority","B and C tie","C represents half the vote"]);
ask("A share of the responses","Of the 20 replies, 8 chose A, 7 chose B and 5 chose C. Find the percentage choosing C.","orgTally",[20],25,
  "Use all replies in the denominator.","The proportion is ~5/20=1/4~.","One quarter is 25%.");
ask("Early and late","A occurs five times among the first ten replies and eight times among all twenty. How many of the final ten replies are A?","orgTally",[10],3,
  "The full stack includes the early responses.","Take away the five early As from the eight As overall.","The remaining three As occur among the last ten.");
ask("Check the audience","All 20 responses came from visitors to the games club. Eight chose A. Which report respects the source?","orgTally",[20],"40% of these club respondents chose A",
  "Name the people actually counted.","Eight of twenty is 40%. Only the club visitors were asked.","The result describes these respondents. It cannot establish a school-wide preference.",["40% of the whole school chose A","40% of these club respondents chose A","Every class prefers A","Eight people in the entire school like A"]);
ask("A different group size","Survey A has 8 positive replies from 20 people. Survey B has 10 from 25. Find the absolute difference between the positive rates in percentage points.","dataCompare",[8,12,10,15],0,
  "Use the survey totals as the two denominators.","Both ~8/20~ and ~10/25~ equal 0.4.","The rates are both 40%, so their difference is zero.");

// 12–16
section("Build an ungrouped table",frequency,4,[12,15],"Include zero as a possible value and distinguish the total frequency from the sum of observations.",
  ["Value times frequency","If the values 0, 1 and 2 have frequencies 3, 1 and 4, there are eight observations. Their sum is ~0\\times3+1\\times1+2\\times4=9~."]);
const raw="The counts are 2, 0, 1, 3, 2, 2, 4, 1, 2, 0, 3, 4, 2, 1, 3, 2. ";
ask("Count the twos",raw+"Make a frequency table from 0 to 4. What is the frequency of 2?","orgList",[1,0],6,
  "Take all records. Sorting is optional.","The values 0, 1, 2, 3, 4 occur 2, 3, 6, 3, 2 times.","The frequency at 2 is 6. The five frequencies sum to 16.");
ask("Zeros are observations",raw+"How many records remain if every zero count is removed?","orgList",[16,1],14,
  "First count how many times zero occurs.","Two of the sixteen records have value zero.","Removing these leaves fourteen. This changes the number of observations even though the sum is unchanged.");
ask("Values of at least three",raw+"Find the fraction of observations that are at least 3.","orgList",[16,0],"5/16",
  "Include records with value 3 as well as value 4.","Three records equal 3 and two equal 4.","The required fraction is ~5/16~.");
ask("Total items counted","The counts 0, 1, 2, 3, 4 have frequencies 2, 3, 6, 3, 2 respectively. Find the sum of all sixteen counts.","orgList",[16,1],32,
  "Multiply each count by its frequency.","The five contributions are 0, 3, 12, 9 and 8.","The values total 32. The frequency total of 16 tells you how many records there are.");
ask("The most common observation","An entry table lists values 0, 1, 2, 3, 4 with frequencies 2, 3, 6, 3, 2. What is the mode?","orgList",[16,0],2,
  "Identify the value associated with the greatest frequency.","Six is the highest frequency in the table.","The value that occurs six times is 2. The mode is 2.");

// 17–21
section("Set class boundaries",frequency,5,[17,20],"Use inequality signs to assign each observation to exactly one class.",
  ["Which side owns 15?","For ~10\\le x<15~ and ~15\\le x<20~, the reading 15 enters the second class only. Changing both conventions together changes where boundary readings belong."]);
ask("Three ten-minute classes",times+"Use ~0\\le x<10~, ~10\\le x<20~ and ~20\\le x<30~. Enter the three frequencies in order.","orgClass",[10,0],[4,8,4],
  "Look closely at the two readings of 10 and the reading of 20.","There are four readings below 10. The two 10s enter the second class, which has eight values.","The final four readings are 20, 22, 25 and 29. The counts sum to 16.","ordered");
ask("Change the endpoint rule",times+"How many readings are in ~0<x\\le10~?","orgClass",[10,1],6,
  "Now the upper limit belongs to the group.","The values 2, 5, 8, 9, 10 and 10 all meet the condition.","The frequency is six, two more than under the previous lower-inclusive rule.");
ask("Exactly fifteen",times+"Find the frequency for ~10<x\\le15~.","orgClass",[5,1],3,
  "Exclude both readings of 10. Include 15.","The readings in the interval are 12, 14 and 15.","The frequency is 3.");
ask("An invalid boundary","The first two classes are ~0\\le x\\le10~ and ~10\\le x<20~. What is wrong with this plan if the data include a time of 10 minutes?","orgClass",[10,0],"A time of 10 fits both classes",
  "Substitute 10 into both inequalities.","Both include equality at 10, so both statements are true for that value.","A class boundary must belong to exactly one group. Use ~x<10~ at the end of the first class.",["A time of 10 fits neither class","A time of 10 fits both classes","The classes have different widths","The two classes are valid as written"]);
ask("Narrower groups",times+"Using classes of width five, lower end included and upper end excluded, find the frequencies for ~10\\le x<15~ and ~15\\le x<20~ in that order.","orgClass",[5,0],[4,4],
  "Check the lower endpoints before counting.","The first group contains 10, 10, 12 and 14.","The second contains 15, 16, 18 and 19. Each has frequency four.","ordered");

// 22–25
section("What grouping loses","statistics-grouped-data",5,[22,24],"Identify a modal class and estimate a mean from class midpoints. Compare the estimate with the original data.",
  ["A representative value","If ~20\\le x<30~ contains six readings, use midpoint 25 to estimate their sum as 150. The actual readings may lie on either side of 25."]);
ask("Choose the modal class","Three equal-width time classes ~0\\le x<10~, ~10\\le x<20~, ~20\\le x<30~ have frequencies 4, 8 and 4. Which class is modal?","orgMean",[10,0],"10 ≤ x < 20",
  "The modal class has the highest frequency.","The middle frequency of eight is greater than the two outer frequencies.","The modal class is 10 ≤ x < 20. A particular most frequent time cannot be identified from these three frequencies alone.",["0 ≤ x < 10","10 ≤ x < 20","20 ≤ x < 30"]);
ask("A missing detail","A table reports eight times in ~10\\le x<20~. Can the grouped table alone tell you how many of those eight times are less than 14?","orgMean",[10,0],"No, the individual values are missing",
  "Try two lists that put eight values in the same class.","Eight times of 11 minutes fit the group. Eight times of 17 minutes also fit.","The first list has eight values below 14 and the second has none. The group count cannot decide.",["Yes, exactly four","Yes, exactly eight","No, the individual values are missing"]);
ask("Estimate the mean time","For classes ~0\\le x<10~, ~10\\le x<20~ and ~20\\le x<30~, the frequencies are 4, 8 and 4. Estimate the mean time in minutes using midpoints.","orgMean",[10,0],15,
  "First find each midpoint. Weight it by the number of observations in that class.","The estimated total is ~5\\times4+15\\times8+25\\times4=240~ minutes.","Divide by 16 readings to obtain an estimated mean of 15 minutes.");
ask("Quantify the error","The 16 actual readings sum to 234 minutes. Their grouped midpoint estimate of the mean is 15 minutes. By how many minutes does the estimate exceed the exact mean?","orgMean",[10,0],0.375,
  "Divide the actual total by the count.","The exact mean is ~234/16=14.625~ minutes.","Subtract to obtain ~15-14.625=0.375~ minutes.");

// 26–32
section("Keep every leaf",leaves,5,[26,31],"Construct an ordered stem-and-leaf diagram, retaining repeated values, zeros and a key.",
  ["Read from the key","With key 3 | 4 meaning 34, a row 3 | 0 4 4 7 records 30, 34, 34 and 37. Each leaf stands for one observation."]);
const sampleA="Sample A is 27, 14, 30, 12, 24, 18, 21, 14, 36, 29, 21, 32. ";
ask("Order the teens",sampleA+"Use tens as stems and units as leaves. Which is the ordered row on stem 1?","orgStem",[1,12,0],"2 4 4 8",
  "List every value from 10 to 19, including duplicates.","The values in that row are 14, 12, 18 and 14.","Order them to get 12, 14, 14, 18. Their leaves are 2 4 4 8.",["2 4 8","4 2 8 4","2 4 4 8","1 2 4 8"]);
ask("How many leaves?",sampleA+"How many leaves should be drawn on stem 2?","orgStem",[1,12,1],5,
  "A repeated observation contributes another leaf.","The twenties are 21, 21, 24, 27 and 29.","There are five leaves.");
ask("Do not lose a zero",sampleA+"Using key 2 | 7 = 27, which observation puts a zero leaf on stem 3?","orgStem",[1,12,1],30,
  "A zero units digit still has a place in the row.","Stem 3 represents the thirties.","The leaf 0 records the value 30.");
ask("Reconstruct a record","A stem-and-leaf diagram has key 1 | 4 = 14. The entry on stem 3 has leaf 6. Which value was recorded?","orgStem",[1,12,1],36,
  "Use the tens and units shown by the key.","Stem 3 contributes 30 and leaf 6 contributes 6.","The original value is 36.");
ask("Audit the leaf count","A list contains 12 values. A diagram contains 4 leaves on stem 1, 5 on stem 2 and 2 on stem 3, with no other rows. How many observations are missing?","orgStem",[1,11,1],1,
  "Count the leaves without counting the stems.","The diagram contains ~4+5+2=11~ leaves.","The twelve observations need twelve leaves. One is missing.");
ask("An empty stem","A list contains 40, 17, 32, 16, 17, 35, 11, 33 and 39. Use consecutive tens stems. Which stem between the first and last should be shown with no leaves?","orgStem",[3,9,1],2,
  "Arrange the values by tens.","There are teens, thirties and forty, but there are no twenties.","Show stem 2 with no leaves. A zero leaf there would mean an actual value of 20.");
ask("A different key","A diagram uses the key 2 | 7 = 2.7 seconds. What time in seconds does 3 | 6 represent?","orgStem",[4,12,1],3.6,
  "The key here uses a decimal point. Rescale the whole-number example by a factor of ten.","The stem gives whole seconds and the leaf gives tenths.","The time is 3.6 seconds.");

// 33–38
section("Summarise an ordered list","statistics-averages-and-range",5,[33,36],"Use a keyed diagram to locate a median, find a range and keep repeated modes.",
  ["Two middle values","For ten observations the median is halfway between positions 5 and 6 after ordering. If those values are 18 and 22 the median is 20, even if 20 has no leaf."]);
ask("Middle of sample A",sampleA+"Find the median.","orgStem",[1,12,1],22.5,
  "Twelve leaves give two middle positions.","The sixth and seventh values are 21 and 24.","Their mean is ~45/2=22.5~.");
ask("Spread of the readings",sampleA+"Calculate the range.","orgStem",[1,12,1],24,
  "Use the smallest and largest complete values.","The endpoints of the ordered list are 12 and 36.","The range is ~36-12=24~.");
ask("Keep the ties",sampleA+"Give both modes in any order.","orgStem",[1,12,1],[14,21],
  "Count occurrences of complete values rather than individual leaf digits.","The values 14 and 21 each occur twice. Every other value occurs once.","Both 14 and 21 are modes.");
ask("Median across a gap","The ordered observations are 11, 16, 17, 17, 32, 33, 35, 39 and 40. Find the median.","orgStem",[3,9,1],32,
  "Ignore the empty stem when counting observations.","There are nine values, so count to position five.","Four values are below 20. The next value, 32, is the median.");
ask("A precise time range","The shortest and longest readings in a time diagram are 1 | 2 and 3 | 6. The key is 2 | 7 = 2.7 seconds. Find the range in seconds.","orgStem",[4,12,1],2.4,
  "Reconstruct both times before subtracting.","The shortest time is 1.2 s and the longest is 3.6 s.","The range is ~3.6-1.2=2.4~ seconds.");
ask("One additional observation",sampleA+"A new value of 41 is added. What is the new median?","orgStem",[1,12,1],24,
  "Where is the new observation added in the ordered list?","The new largest entry leaves the original lower positions unchanged. There are now thirteen entries.","The seventh value is 24, so this is the new median.");

// 39–45
section("Compare two samples",leaves,5,[39,44],"Read a back-to-back diagram from its central stem and compare the samples using the same measure.",
  ["Mind the direction","With the key 4 | 2 | 7 representing 24 on the left and 27 on the right, read units outwards from the stem. Write smaller leaves near the stem on both sides."]);
const both="A contains 12, 14, 14, 18, 21, 21, 24, 27, 29, 30, 32, 36. B contains 11, 19, 20, 21, 23, 23, 27, 31, 35, 39. ";
ask("Order the left side","The left sample has values 21, 21, 24, 27 and 29 on stem 2. Read the printed page from left to right. Which sequence ends against the stem?","orgPair",[1],"9 7 4 1 1",
  "On the left, put the smallest leaf closest to the stem.","The increasing order outwards from the stem is 1, 1, 4, 7, 9.","From the left edge towards the stem this appears as 9 7 4 1 1.",["1 1 4 7 9","9 7 4 1 1","9 7 4 1","2 2 2 2 2"]);
ask("Read the facing leaves","A diagram has key 4 | 2 | 7 meaning 24 on the left and 27 on the right. Decode 6 | 3 | 1 in left then right order.","orgPair",[1],[36,31],
  "The middle digit is shared by both sides.","The shared stem 3 means all these values are in the thirties.","The left leaf gives 36 and the right gives 31.","ordered");
ask("Keep both sample sizes",both+"How many observations do A and B contain respectively?","orgPair",[1],[12,10],
  "Count the leaves separately on each side.","A contains 4, 5 and 3 observations in the three rows.","B contains 2, 5 and 3. Their totals are 12 and 10.","ordered");
ask("Compare centres",both+"By how much does the median of B exceed the median of A?","orgPair",[1],0.5,
  "Use the middle positions appropriate to each sample size.","For A the middle values are 21 and 24, giving 22.5. For B they are 23 and 23, giving 23.","The difference is ~23-22.5=0.5~.");
ask("Compare ranges",both+"Find the positive difference between the two ranges.","orgPair",[1],4,
  "Read the smallest and largest entry on each side.","A has range ~36-12=24~. B has range ~39-11=28~.","The ranges differ by 4.");
ask("Same row count, different shares",both+"Five values in each sample are in the twenties. Which sample has the greater proportion in the twenties?","orgPair",[1],"B",
  "Equal counts need not be equal shares.","A has proportion ~5/12~. B has proportion ~5/10=1/2~.","Five out of ten is greater than five out of twelve, so B has the larger share.",["A","B","Equal shares"]);
ask("A defensible comparison",both+"Which description correctly compares these observations?","orgPair",[1],"B has a higher median and a greater range",
  "Check both centre and spread.","The medians are 22.5 for A and 23 for B. The ranges are 24 and 28 respectively.","For these samples B is slightly higher in median and has a greater range. No statement about every future sample follows.",["Both ranges are equal","B has a higher median and a greater range","Every value of B exceeds every value of A","A has the higher median"]);

// 46–52
section("Cross two categories",data,5,[46,51],"Record one booking in one cell. Read the intersection of a session and a venue.",
  ["Count the observation once","A morning booking in the Garden increases the morning row total, the Garden column total and the grand total by one each. Only one interior cell changes."]);
const booking="Morning bookings for Studio, Garden and Gallery are 5, 3 and 2. The afternoon counts are 2, 3 and 5. ";
ask("Enter the bookings","Read A1, P3, A2, A1, P2 in that order. A means morning and P means afternoon. Venues 1, 2, 3 are Studio, Garden, Gallery. Give the morning counts by venue in order.","orgRows",[1,0],[2,1,0],
  "Stop the model after five records. Keep only the codes beginning A for the morning row.","The morning entries are A1, A2 and A1.","They give 2 Studio, 1 Garden and 0 Gallery bookings.","ordered");
ask("Two conditions",booking+"How many bookings are both afternoon and Gallery?","orgRows",[20,0],5,
  "The word both selects one intersection.","Use the afternoon row and the Gallery column.","Their shared cell contains 5.");
ask("Read across",booking+"How many visitors booked the morning?","orgRows",[20,0],10,
  "Each visitor booked one venue only.","Add the three morning cells.","The total is ~5+3+2=10~.");
ask("Read down",booking+"Find the total number of Studio bookings.","orgRows",[20,0],7,
  "Include both sessions for the same venue.","Studio has five morning bookings and two in the afternoon.","The total is 7.");
ask("Combine venues",booking+"How many bookings were for venues other than the Garden?","orgRows",[20,1],14,
  "Find the Garden column total and subtract from the grand total.","There are six Garden bookings out of twenty.","The remaining ~20-6=14~ are at the Studio or Gallery.");
ask("Either condition",booking+"How many bookings were in the morning or at the Studio, including those satisfying both conditions?","orgRows",[20,1],12,
  "Count all morning bookings first. Which Studio bookings are left?","All ten morning bookings count. The five morning Studio bookings are already included.","Add the two afternoon Studio bookings, giving 12. Equivalently ~10+7-5=12~.");
ask("Neither condition",booking+"How many bookings were neither morning nor Studio?","orgRows",[20,1],8,
  "Restrict attention to the afternoon row and remove Studio.","The afternoon Garden and Gallery entries are 3 and 5.","Their total is eight.");

// 53–60
section("Find the missing entry",data,5,[54,59],"Work backwards from row and column totals and check a proposed table two ways.",
  ["Use one total at a time","If there are 21 indoor visitors altogether and 9 of them came in the afternoon, then ~21-9=12~ came in the morning. Use the other direction of the table to verify."]);
ask("A row has a gap","The morning group has 17 visitors. Six choose outdoors. Everyone chooses indoors or outdoors. How many choose indoors?","dataTwoWay",[0,6,8,7],11,
  "Use the morning row only. The zero in the model is a starting value.","Subtract the six outdoor visitors from seventeen.","The missing count is 11.");
ask("Fill both rows","Morning and afternoon totals are 18 and 22. Indoors attracts 7 in the morning and 13 in the afternoon. Give the two outdoor counts in morning then afternoon order.","dataTwoWay",[7,0,13,0],[11,9],
  "Change the two zero entries until each row total matches the question.","Morning outdoors is ~18-7=11~. Afternoon outdoors is ~22-13=9~.","The outdoor count totals 20. The indoor total is also 20, confirming 40 visitors.","ordered");
ask("A column has a gap","There were 26 outdoor visits in two sessions. Eleven were in the afternoon. How many were in the morning?","dataTwoWay",[13,0,7,11],15,
  "The total refers to outdoors only.","Keep the outdoor column and use both sessions.","Morning outdoors is ~26-11=15~.");
ask("A whole table from three facts","The grand total is 46. The morning total is 21. Of the 23 indoor visitors, 12 attended in the morning. Find the afternoon outdoor count.","dataTwoWay",[12,9,11,0],14,
  "Find the afternoon total and its indoor part first.","Afternoon visitors total ~46-21=25~. Of these ~23-12=11~ are indoors.","The outdoor count in the afternoon is ~25-11=14~.");
ask("Can the totals agree?","The session totals are 23 and 21. The venue totals are 24 and 20. Which conclusion follows from the totals alone?","dataTwoWay",[13,10,11,10],"The grand totals agree, but individual cells still need checking",
  "Add each pair. Think about moving a pair of records between cells.","Both pairs sum to 44. For example, rows 13, 10 and 11, 10 satisfy both totals.","Rows 12, 11 and 12, 9 also work. Agreeing totals do not specify the four cells.",["Every cell is proved correct","The totals disagree","The grand totals agree, but individual cells still need checking"]);
ask("An impossible cell","A proposed table has 16 afternoon visitors but 18 afternoon indoor visitors. By how many does this cell exceed the maximum possible count for its row?","dataTwoWay",[9,6,18,0],2,
  "A cell cannot contain more people than its entire row.","Even if every afternoon visitor were indoors, the cell could be at most sixteen.","The entry is ~18-16=2~ too large.");
ask("Change one booking",booking+"One morning Studio visitor changes to an afternoon Gallery visit. Give the new totals for Studio and Gallery, in that order.","orgRows",[20,1],[6,8],
  "Take one person out of one column before adding to the other.","The Studio total changes from seven to six. The Gallery total changes from seven to eight.","The Garden total is still six, so the grand total remains twenty.","ordered");
ask("Swap only the time",booking+"Two morning Garden visitors switch to the afternoon Garden. What happens to the Garden total?","orgRows",[20,1],"It remains 6",
  "Does anyone leave this venue?","The Garden entries change from 3 and 3 to 1 and 5.","Both entries are in the same column. Their sum remains 6.",["It becomes 4","It remains 6","It becomes 8"]);

// 61–68
section("Choose the comparison group",frequency,4,[61,67],"Use the reference group in the question as the denominator. Compare samples of different sizes.",
  ["Part of which group?","Nine morning visitors choose indoors. If there are 12 morning visitors, that is 75% of the morning group. If there are 30 visitors overall, it is 30% of all visitors."]);
ask("Within a venue",booking+"What fraction of Studio visitors came in the morning?","orgRows",[20,1],"5/7",
  "The denominator is the full Studio column.","The Studio total is seven, of whom five came in the morning.","The fraction is ~5/7~.");
ask("Within a session",booking+"What percentage of morning visitors chose Studio?","orgRows",[20,1],50,
  "Use the morning total as the denominator.","Five of the ten morning visitors chose Studio.","The proportion is one half or 50%.");
ask("Across the whole group",booking+"What percentage of all bookings were for the afternoon Garden session?","orgRows",[20,1],15,
  "Use the one selected cell over the grand total.","The afternoon Garden cell contains three. Both rows together contain twenty.","The percentage is ~100\\times3/20=15~.");
ask("Within a combined group",booking+"Of the bookings for either the Studio or Gallery, what fraction were for the afternoon?","orgRows",[20,1],"1/2",
  "Exclude the Garden from both rows.","The Studio and Gallery together account for fourteen visits. The afternoon has seven of those.","The fraction is ~7/14=1/2~.");
ask("A different denominator","A table shows 18 morning visitors including 12 indoors, and 27 afternoon visitors including 15 indoors. What fraction of all indoor visitors came in the afternoon?","dataTwoWay",[12,6,15,12],"5/9",
  "Count indoor visitors from both sessions.","There were ~12+15=27~ indoor visitors and 15 were afternoon visitors.","The fraction is ~15/27=5/9~.");
ask("More votes or a higher rate?","Group A has 15 yes and 5 no. Group B has 18 yes and 12 no. Which statement is correct?","dataCompare",[15,5,18,12],"B has more yes votes but A has a higher yes rate",
  "Compare counts first and then compare fractions.","Group B has more yes votes, 18 against 15. Group A has rate 75% and group B has rate 60%.","A has the greater proportion even though B has more positive replies.",["A has more yes votes","B has more yes votes but A has a higher yes rate","The two rates are equal"]);
ask("Combine unequal groups","Group A gives 8 yes and 2 no. Group B gives 12 yes and 18 no. Find the percentage of yes replies overall.","dataCompare",[8,2,12,18],50,
  "Pool the yes counts and then pool all replies.","The combined numerator is 20 and the combined denominator is 40.","The overall result is 50%. Averaging 80% and 40% would wrongly give the groups equal weight.");
ask("Explain a false conclusion","Of 12 sampled visitors in A, 9 support a change. In B, 14 of 20 support it. A report says support is higher in B because 14 exceeds 9. Which value shows the percentage point advantage of A?","dataCompare",[9,3,14,6],5,
  "Compute both rates before comparing the samples.","The rates are ~9/12=75\\%~ and ~14/20=70\\%~.","A is five percentage points higher in the observed samples.");

// 69–75
section("Use a reference table",data,5,[69,74],"Read a value by its row and column labels. Check the units and decide whether to add, subtract or multiply.",
  ["Check the units","A ticket table gives amounts in cents. Two tickets listed at 260 cents each cost 520 cents, which is $5.20. A cell in this table is a price rather than a count."]);
const seats="Available seats in rooms Oak, Elm and Pine are Mon 24, 18, 30, Tue 20, 25, 16 and Wed 28, 15, 32. ";
const fares="Single fares to East, West and North, in cents, are Child 180, 230, 310, Student 270, 350, 440 and Adult 420, 550, 680. ";
ask("Locate a room",seats+"How many seats are available in Elm on Tuesday?","orgLookup",[1,1,1],25,
  "Select the day and then the room.","Choose the Tuesday row. The entries are 20, 25 and 16.","Elm is the middle column. Its entry is 25 seats.");
ask("Would the group fit?",seats+"A group of 26 needs one room on Tuesday. How many more seats would the largest available room need?","orgLookup",[1,2,1],1,
  "Compare all three Tuesday entries.","The largest Tuesday availability is 25 in Elm.","The shortfall is ~26-25=1~ seat.");
ask("Read down the column",seats+"How many more seats are available in Pine on Wednesday than in Pine on Tuesday?","orgLookup",[1,3,3],16,
  "The room stays the same. Only the day changes.","Pine has 32 available seats on Wednesday and 16 on Tuesday.","The difference is sixteen seats.");
ask("Share a meeting",seats+"Two groups can split between Oak and Elm on Monday. How many visitors can be seated altogether in these two rooms?","orgLookup",[1,1,1],42,
  "Use the Monday row only.","The two rooms have 24 and 18 seats available.","The groups may use both rooms, so add to get ~24+18=42~ seats.");
ask("Convert a fare",fares+"Find the price in dollars of one student ticket to North.","orgLookup",[2,2,1],4.4,
  "Read the Student row in the North column.","The price is 440 cents.","Divide by 100 to express the price as $4.40.");
ask("A family trip",fares+"One adult and two children travel to West. Find their total fare in dollars.","orgLookup",[2,1,2],10.1,
  "Keep to the West column and count the child price twice.","The fare in cents is ~550+2\\times230=1010~.","The total in dollars is $10.10.");
ask("Return change",fares+"One adult and one student travel to East. They pay $10. How many cents of change should they receive?","orgLookup",[2,3,1],310,
  "Convert $10 to cents before subtracting.","The fares add to ~420+270=690~ cents. Payment is 1000 cents.","The change is ~1000-690=310~ cents.");

// 76–78
section("Exit check",data,4,[76,77,78],"Read a class boundary, recover a value from a key and choose the correct denominator.");
ask("Exit · An exact boundary","The classes are ~0\\le x<10~, ~10\\le x<20~ and ~20\\le x<30~. Which class contains exactly 20 minutes?","orgClass",[10,0],"20 ≤ x < 30",
  "Identify the side with the equality sign.","The middle class requires a value strictly less than 20.","The final class includes its lower boundary, 20.",["0 ≤ x < 10","10 ≤ x < 20","20 ≤ x < 30"]);
ask("Exit · Check the key","A diagram uses 2 | 7 = 2.7 seconds. What is the value in seconds of 1 | 8?","orgStem",[4,12,1],1.8,
  "Match each digit to its place value in the key.","The stem is one whole second and the leaf represents eight tenths.","The value is 1.8 seconds.");
ask("Exit · Use the row total","In the morning, 7 people choose indoors and 13 choose outdoors. In the afternoon, 9 choose indoors and 11 outdoors. What percentage of morning visitors choose outdoors?","dataTwoWay",[7,13,9,11],65,
  "Use only the morning row.","The morning total is twenty. Thirteen of these visitors choose outdoors.","The percentage is ~100\\times13/20=65~.");

export const organisingDeck=assemble(course[22],groups,cards,{model:"orgClass",seed:[10,0]},{
  hook:"Two pupils use the same sixteen times and the same class width. One counts four times in the first class and the other counts six. Could both tables be correct?",
  objective:"Check tallies and frequency tables, choose consistent intervals, read keyed stem-and-leaf diagrams and interpret two-way and reference tables.",
  success:"I can account for every observation, explain what grouping hides, compare samples using their actual sizes and identify the denominator or unit required.",
  codes:"C9.1 / E9.1 · C9.2 / E9.2 · C9.3 / E9.3 · C9.4 / E9.4",
  homework:"Record twelve two-digit values and make an ordered stem-and-leaf diagram with a key. Group the same values into equal-width classes. Write a question that both displays can answer and a second question that only the ungrouped diagram can answer.",
  examples,
  notes:[
    ["Tally","Use one mark per response and cross each group of four with a fifth stroke. Verify the frequency total against the source list."],
    ["Group","Choose intervals that cover all observations exactly once. Check values on boundaries. A grouped table generally loses the individual values."],
    ["Estimate","Choose each class midpoint, multiply by its frequency, add the products and divide by the total frequency. This gives an estimate because the actual values may differ from the midpoints."],
    ["Stem and leaf","Give a key, use one leaf per value and keep repeats and zeros. Show intermediate empty rows. In a back-to-back diagram sort each row outwards from the stem."],
    ["Compare","Compare like measures, such as two medians or two ranges. Use a proportion when comparing parts of groups of different sizes."],
    ["Two-way tables","A cell satisfies both labels. Add across or down for a marginal total. Count an intersection only once when combining groups."],
    ["Reference tables","Read the heading, unit, row and column. Check whether the entry is a count, a price or another quantity before using it."]
  ]
});
