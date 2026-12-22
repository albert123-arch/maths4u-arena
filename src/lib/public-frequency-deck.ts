import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {FrequencyModel} from "./public-frequency-tools";

const {groups,cards,examples,section,ask}=lessonCards<FrequencyModel>();
const tables="statistics-frequency-tables",main="statistics-averages-and-range",leaves="statistics-stem-and-leaf";
const rows="frqRows",ranks="frqRanks",trial="frqTrial",feed="frqFeed",teams="frqTeams",stem="frqStems",split="frqSplit";

section("Count people, then count items",tables,7,[1,3,5],
  "Each row gives a value x and its frequency f. Add frequencies to count observations. Multiply each value by its frequency and add the products to find the total of the readings.",
  ["Boxes returned","The values 0, 1, 2 have frequencies 3, 5, 2. There are 10 customers. Together they return ~0\\times3+1\\times5+2\\times2=9~ boxes. The mean is 9/10 of a box per customer."]);
ask("How many readers?","The numbers of books borrowed are 0, 1, 2, 3, 4. Their frequencies are 3, 5, 7, 4, 1 respectively. How many readers were surveyed?",rows,[3,5,7,4,1,0],20,
  "Include people who borrowed no books.","The frequencies count people. Add 3 + 5 + 7 + 4 + 1.","There were 20 readers.");
ask("One row contributes","Seven pupils each borrow 2 books. What is the contribution of their row to the total number of books?",rows,[3,5,7,4,1,0],14,
  "Every pupil contributes the same number of books.","There are seven copies of the value 2.","The contribution is 2 × 7 = 14 books.");
ask("Turn the table into a total","For books borrowed 0, 1, 2, 3, 4 the reader counts are 3, 5, 7, 4, 1. How many books were borrowed altogether?",rows,[3,5,7,4,1,1],35,
  "Use every product, including zero.","The five products are 0, 5, 14, 12 and 4.","Their sum is 35 books. The sum of the frequencies would count readers.");
ask("Mean number borrowed","The borrowing counts 0, 1, 2, 3, 4 occur 3, 5, 7, 4, 1 times respectively. Find the mean number of books per reader.",rows,[3,5,7,4,1,0],1.75,
  "Divide a number of books by a number of people.","The table represents 35 books and 20 readers.","The mean is 35 ÷ 20 = 1.75 books per reader.");
ask("Mode or frequency?","The numbers of siblings 0, 1, 2, 3, 4 have frequencies 4, 7, 8, 3, 1. Give the mode and then its frequency.",rows,[4,7,8,3,1,0],[2,8],
  "Look across the row with the highest count.","The greatest frequency is 8, in the row for two siblings.","The mode is 2 and its frequency is 8.","ordered");
ask("Ignore empty endpoints","The values 0, 1, 2, 3, 4 have frequencies 0, 6, 3, 8, 0. Find the range of the observations.",rows,[0,6,3,8,0,0],2,
  "Find the first and last rows that actually contain observations.","The least recorded value is 1, and the greatest is 3.","The range is 3 − 1 = 2. The empty rows add no values.");

section("Follow the running count",main,8,[7,9,12,14],
  "In an ordered frequency table a row covers consecutive positions. For 13 observations use position 7. For 14 use positions 7 and 8. Read the corresponding values before averaging them.",
  ["An even number of scores","Scores 0, 5 and 10 have frequencies 3, 2 and 5. Positions 1 to 3 contain 0, positions 4 to 5 contain 5, and positions 6 to 10 contain 10. The median is (5 + 10) ÷ 2 = 7.5."]);
ask("Which ranks?","Scores 0, 5, 10, 15, 20 have frequencies 1, 4, 5, 6, 4. Give the two middle positions in ascending order.",ranks,[1,4,5,6,4,0],[10,11],
  "Count all the scores first.","The total frequency is 20. There are two middle positions.","Use positions 20 ÷ 2 = 10 and 10 + 1 = 11.","ordered");
ask("A row of tens","For scores 0, 5, 10, 15, 20 with frequencies 1, 4, 5, 6, 4, give the first and last positions occupied by score 10, in order.",ranks,[1,4,5,6,4,0],[6,10],
  "How many values are below 10?","One score of 0 and four scores of 5 fill positions 1 to 5.","The five scores of 10 occupy positions 6 to 10 inclusive.","ordered");
ask("A median between rows","Scores of 0, 5, 10, 15, 20 occur 1, 4, 5, 6, 4 times. Find the median score.",ranks,[1,4,5,6,4,0],12.5,
  "Read the values at the two central positions.","The 10th value is 10, at the end of its row. The 11th is 15.","The median is (10 + 15) ÷ 2 = 12.5.");
ask("Inside one block","The frequencies of 0, 5, 10, 15, 20 are 2, 3, 8, 4, 1. Find the median.",ranks,[2,3,8,4,1,0],10,
  "There are 18 entries, so locate the ninth and tenth.","The running count is 5 at the end of the 5 row and 13 at the end of the 10 row.","Both central positions contain 10. Their mean is 10.");
ask("A gap in the list","A sample contains scores 0, 5, 10, 15, 20 with frequencies 3, 5, 0, 4, 4. What is the median?",ranks,[3,5,0,4,4,0],10,
  "A median need not be a score that occurred.","There are 16 entries. The eighth is 5. With no tens, the ninth is 15.","The median is (5 + 15) ÷ 2 = 10 even though the frequency of 10 is zero.");
ask("An odd count","For values 0, 5, 10, 15, 20, frequencies are 2, 3, 4, 6, 2. Give the median position and then the median value.",ranks,[2,3,4,6,2,0],[9,10],
  "For an odd count add one before halving.","There are 17 observations, so the median is at position 9.","The running count reaches 9 in the row for 10. The required pair is 9, 10.","ordered");
ask("Two modal scores","The scores 0, 5, 10, 15, 20 occur 1, 7, 2, 7, 3 times. Give both modes in either order.",ranks,[1,7,2,7,3,0],[5,15],
  "Look for a shared greatest frequency.","The greatest frequency is 7 in two rows.","These rows represent scores of 5 and 15.");
ask("Check the denominator","The values 0, 5, 10, 15, 20 have frequencies 1, 2, 4, 2, 1. Which calculation divides the total score by the total frequency?",ranks,[1,2,4,2,1,0],"100 ÷ 10",
  "Check the units of both parts of the fraction.","The total score is 0 + 10 + 40 + 30 + 20 = 100. The total number of entries is 10.","Divide by the number of observations. Averaging the five labels happens to give the same result here, but ignores the frequencies.",["50 ÷ 5","100 ÷ 5","100 ÷ 10","10 ÷ 5"]);

section("Find an unknown frequency",tables,7,[15,17,20],
  "Use a letter for the missing frequency. A new observation changes the count as well as the total. Test a proposed count against every condition, including the need for a whole number.",
  ["A missing row","The values 1, 2, 4 have frequencies 3, 2 and f. If the mean is 2.5, then ~7+4f=2.5(5+f)~. This gives ~f=11/3~, so an exact mean of 2.5 is impossible with those two known counts."]);
ask("Use the sample size","A table of 25 observations gives frequencies 4, 6, 8, 2, f for 0, 1, 2, 3, 4. Find f.",rows,[4,6,8,2,1,0],5,
  "The frequency total is known.","The first four counts add to 20.","The missing count is 25 − 20 = 5.");
ask("Use the total score","For scores 0, 1, 2, 3, 4 the frequencies are 2, 4, 3, 2, f. The total score is 40. Find f.",rows,[2,4,3,2,1,1],6,
  "A score of 4 contributes four points each time.","The known contribution is 0 + 4 + 6 + 6 = 16.","The last row contributes 40 − 16 = 24, so f = 24 ÷ 4 = 6.");
ask("A mean of two","The values 0, 1, 2, 3, 4 have frequencies 3, 4, 2, 2, f. The exact mean is 2. Find f.",trial,[3,4,2,2,1,2],4,
  "The total frequency is 11 + f.","The total value is ~14+4f~. Set ~14+4f=2(11+f)~.","Then ~2f=8~, so f = 4. Check 30 ÷ 15 = 2.");
ask("Both totals move","In the trial model the target mean is 2.5. If you add one observation with value 4, by how much does the actual total minus the required total increase?",trial,[1,3,2,2,3,2.5],1.5,
  "Compare the change on each side of the target equation.","The actual total grows by 4. The required total grows by 2.5 for the extra entry.","The gap increases by 4 − 2.5 = 1.5.");
ask("A fractional frequency?","Values 0, 1, 2, 3, 4 have frequencies 1, 3, 1, 0, f. Could the exact mean be 2?",trial,[1,3,1,0,2,2],"No, the equation gives a non-integer frequency",
  "Build the equation and test the result against the meaning of f.","~5+4f=2(5+f)~ gives ~2f=5~ and f = 2.5.","A frequency is a whole count. Rounding f would change the exact mean.",["Yes, take f = 2.5","Yes, round f to 3","No, the equation gives a non-integer frequency"]);
ask("Check two conditions","For scores 0, 1, 2, 3, 4 the frequencies are 1, 4, 4, 2, f. The mean is exactly 2. Find the missing frequency and then the range.",trial,[1,4,4,2,1,2],[2,4],
  "Find f before deciding which score is the largest observed.","~18+4f=2(11+f)~ gives ~2f=4~, so f = 2.","Both 0 and 4 occur. The range is 4 − 0 = 4.","ordered");

section("Build a table from a record",tables,8,[21,24,27],
  "Make one tally for each observation. Check the number of tallies against the original list. Compare a direct sum of the readings with a sum of products from the table.",
  ["One entry at a time","For 3, 1, 3, 0, 2, 1 the frequencies of 0, 1, 2, 3 are 1, 2, 1, 2. The direct sum is 10. The frequency products give 0 + 2 + 2 + 6 = 10 as well."]);
ask("The first eight records","A counter records 2, 0, 3, 1, 2, 4, 3, 2. How many of these eight observations have value 2?",feed,[8,0],3,
  "Work from left to right, marking each occurrence once.","The value 2 appears at positions 1, 5 and 8 in the input.","The frequency is 3.");
ask("One more record","After 2, 0, 3, 1, 2, 4, 3, 2 the next observation is 0. What happens to the count and to the sum of the readings?",feed,[8,1],"Count rises by 1 and sum stays fixed",
  "One new observation has arrived.","Its frequency contribution is 1. Its contribution to the sum is zero.","The count goes from 8 to 9 but the total stays 17.",["Both rise by 1","Count rises by 1 and sum stays fixed","Neither changes"]);
ask("Make the tally","Record the data 2, 0, 3, 1, 2, 4, 3, 2, 0, 3, 1, 4, 3, 2, 3, 1. Give the frequencies of 0, 1 and 4 in that order.",feed,[16,0],[2,3,2],
  "Use separate tally marks for each of the five possible values.","The ordered counts for values 0 to 4 are 2, 3, 4, 5 and 2.","Read the requested rows in order to get 2, 3 and 2.","ordered");
ask("Check the sum twice","A register shows 2, 0, 3, 1, 2, 4, 3, 2, 0, 3, 1, 4, 3, 2, 3, 1. What is the sum of the observations?",feed,[16,0],34,
  "The first eight and the final eight can be checked separately.","Each half sums to 17. Alternatively use the products 0, 3, 8, 15 and 8.","The total is 34 by either method.");
ask("Use the completed table","A table for 0, 1, 2, 3, 4 has frequencies 2, 3, 4, 5, 2. Find the exact mean.",feed,[16,1],2.125,
  "Find the total of the frequencies as well as the products.","The frequency total is 16 and the product total is 34.","The mean is 34/16 = 17/8 = 2.125.");
ask("Is the mode the median?","For 0, 1, 2, 3, 4 with frequencies 2, 3, 4, 5, 2, give the median and mode in that order.",feed,[16,0],[2,3],
  "Use positions for one answer and the greatest frequency for the other.","Positions 8 and 9 lie within the group of four 2s at positions 6 to 9.","The median is 2. The largest count is five for the value 3, so the mode is 3.","ordered");
ask("Spot a copying error","A list of 16 observations totalling 34 is entered in a table. It gives frequencies 2, 3, 5, 4, 2 for 0, 1, 2, 3, 4. Which statement detects an error?",feed,[16,1],"The frequency count fits but the product total is 33",
  "A correct count alone need not make the entries correct.","The frequencies sum to 16. The products add to 0 + 3 + 10 + 12 + 8 = 33.","The count agrees but the total is one too low. A value of 3 may have been entered as 2.",["The count is 17","The frequency count fits but the product total is 33","Both totals fit"]);

section("One club or both?",tables,7,[28,31,33],
  "Choose the correct group before calculating. Add frequencies across a row to combine groups. Use the relevant column total when finding a mean or locating the middle.",
  ["An attendance table","Two classes have frequencies 2, 1, 3 and 1, 4, 2 for 0, 1, 2 absences. Adding in matching rows gives 3, 5, 5. There are 13 pupils and 15 absences, giving mean 15/13."]);
ask("Club membership","Club A records 0 to 4 visits with frequencies 2, 4, 5, 3, 1. Club B records them with frequencies 0, 1, 4, 3, 2. Give the number of members in A and B, in that order.",teams,[1,0],[15,10],
  "Add counts within each column separately.","The A counts give 2 + 4 + 5 + 3 + 1 = 15.","The B counts give 0 + 1 + 4 + 3 + 2 = 10.","ordered");
ask("Mean visits in A","For club A the visit counts 0, 1, 2, 3, 4 have frequencies 2, 4, 5, 3, 1. Find the mean number of visits per member.",teams,[1,1],1.8,
  "There are 15 club members.","The total of the visits is 0 + 4 + 10 + 9 + 4 = 27.","27 ÷ 15 = 1.8 visits per member.");
ask("Club B’s median","Club B has frequencies 0, 1, 4, 3, 2 for 0, 1, 2, 3, 4 visits. What is the median number of visits?",teams,[2,0],2.5,
  "There are 10 members. Find positions 5 and 6.","Position 5 is the last 2. Position 6 is the first 3.","Their mean is 2.5 visits.");
ask("Pool the visits","For 0 to 4 visits the frequencies are 2, 4, 5, 3, 1 in A and 0, 1, 4, 3, 2 in B. The clubs have no members in common. Find the combined mean.",teams,[3,0],2.12,
  "Use all 25 members together.","The combined frequencies are 2, 5, 9, 6, 3. They represent 5 + 18 + 18 + 12 = 53 visits.","53 ÷ 25 = 2.12 visits per member.");
ask("Which range is wider?","Visits from 0 to 4 have counts 2, 4, 5, 3, 1 in club A and 0, 1, 4, 3, 2 in club B. Give the ranges of A and B in order.",teams,[2,0],[4,3],
  "An empty row at 0 matters to the lower endpoint.","A has visits from 0 through 4. B has no zeros, so its first observed count is 1.","The ranges are 4 − 0 = 4 and 4 − 1 = 3.","ordered");
ask("A weighted comparison","Club A has 15 members with mean visits 1.8. Club B has 10 members with mean 2.6. Why is the combined mean below 2.2, the simple average of those two means?",teams,[3,1],"More members belong to the lower-mean group",
  "Compare the group sizes rather than counting two clubs.","The 15 members of A carry more weight than B’s 10. Their mean is smaller.","The weighted calculation gives (27 + 26) ÷ 25 = 2.12, which is below 2.2.",["Both clubs have equal weight","More members belong to the lower-mean group","A zero frequency makes a mean impossible"]);

const ordinary="Stems 1, 2, 3 have leaves (2, 4, 4, 7), (0, 1, 1, 1, 6, 9), (1, 5, 8) respectively. ";
const whole=ordinary+"The key reads 2 | 6 as 26. ";
const decimal=ordinary+"The key reads 2 | 6 as 2.6. ";
section("Read every leaf",leaves,8,[34,36,38,40],
  "Read a stem and a leaf together. A zero leaf records a value and repeated leaves represent repeated observations. Use the key to decide which place value belongs to a leaf.",
  ["A scale in tenths","The key 4 | 7 means 4.7. On stem 4 the leaves 0, 1, 1, 9 give 4.0, 4.1, 4.1 and 4.9. All four values count. The median and mode are both 4.1."]);
ask("Count the leaves",whole+"How many readings are recorded?",stem,[29,0,0],13,
  "Count each leaf once, including the zero.","There are four leaves on stem 1, six on stem 2 and three on stem 3.","The total is 4 + 6 + 3 = 13 readings.");
ask("Across the stems",whole+"What is the range?",stem,[29,0,0],26,
  "Read the first and final leaves with their stems.","The least value is 12 and the greatest is 38.","The range is 38 − 12 = 26.");
ask("The seventh entry",whole+"Find the median.",stem,[29,0,0],21,
  "Find the middle rank among 13 values.","Rank 7 is three places into stem 2. The first three leaves there are 0, 1, 1.","The third leaf in that row gives 21.");
ask("Name the repeated reading",whole+"Give the mode and its frequency, in order.",stem,[29,0,0],[21,3],
  "A leaf 1 can represent different numbers on different stems.","There are three leaves equal to 1 on stem 2. The reading 14 occurs twice.","The mode is 21 with frequency 3.","ordered");
ask("Find a mean without losing zeros",whole+"Find the mean.",stem,[29,0,0],23,
  "Add each row as actual values, including 20.","The row totals are 57, 138 and 104. Their sum is 299.","There are 13 observations, giving mean 299 ÷ 13 = 23.");
ask("Read the decimal precision",decimal+"Find the median and range, in that order.",stem,[29,1,0],[2.1,2.6],
  "Both the middle and end readings use the new unit.","Rank 7 is 2.1. The two extremes are 1.2 and 3.8.","The median is 2.1 and the range is 3.8 − 1.2 = 2.6.","ordered");
ask("A replacement leaf",whole+"The 29 is corrected to 14. Give both modes after the correction.",stem,[29,0,0],[14,21],
  "Replace one leaf rather than appending another.","The two 14s become three 14s. The three observations at 21 remain.","The two highest frequencies are equal, so 14 and 21 are both modes.");

const double="Each stem uses two rows, first leaves 0–4 and then 5–9. The leaf rows are 3: (1, 2, 4) and (5, 5, 9), 4: (0, 3, 4) and (6, 9), 5: (0, 2) and (5, 5, 8). ";
const units=double+"The key reads 4 | 7 as 47. ";
section("Split long rows",leaves,9,[41,43,46],
  "A split diagram repeats a stem. The lower leaves, usually 0 to 4, occupy one row. The higher leaves, usually 5 to 9, occupy the next. Both rows have the same place value.",
  ["Moving across a break","On stem 6, the rows (0, 3, 4) and (5, 7, 9) describe 60, 63, 64, 65, 67, 69 when 6 | 3 means 63. Splitting the row keeps the same six readings."]);
ask("Place a new reading","A stem-and-leaf display uses rows for leaves 0 to 4 and 5 to 9 in that order. The key reads 4 | 7 as 47. Where should 45 go?",split,[1,0,0],"Second row of stem 4, leaf 5",
  "The units digit decides the band.","45 uses stem 4 and leaf 5.","Leaf 5 belongs in the band from 5 to 9, which is the second row.",["First row of stem 4, leaf 5","Second row of stem 4, leaf 5","First row of stem 5, leaf 4"]);
ask("Count across six rows",units+"How many observations are there?",split,[1,0,0],16,
  "Repeated stem labels are not observations.","The row counts are 3, 3, 3, 2, 2 and 3.","Their sum is 16.");
ask("Two middle leaves",units+"Find the median.",split,[1,0,0],43.5,
  "The central positions are 8 and 9.","The first six values lie on stem 3. Positions 7, 8 and 9 are 40, 43 and 44.","Use 43 and 44. The median is 43.5.");
ask("A split with two peaks",units+"Give all modes in either order.",split,[1,0,0],[35,55],
  "Look for repeats of a complete value.","There are two 5s on the second row of stem 3 and two on the second row of stem 5.","The values 35 and 55 occur twice each. All other values occur once.");
ask("The endpoints",units+"Calculate the range.",split,[1,0,0],27,
  "Use the first occupied row and the last occupied row.","The minimum is 31 and the maximum is 58.","The range is 58 − 31 = 27.");
ask("A smaller unit",double+"The key now reads 4 | 7 as 4.7. Find the exact median.",split,[1,1,0],4.35,
  "The two central readings are given to one decimal place.","Positions 8 and 9 hold 4.3 and 4.4.","The value halfway between them is (4.3 + 4.4) ÷ 2 = 4.35. Do not round the answer.");
ask("Join the rows","The two rows of each split stem are joined in increasing leaf order, without changing the key. Which statistics must stay the same? Select all that apply.",split,[1,0,0],"Mean|Median|Mode or modes|Range",
  "Joining rows does not change any observations.","The count and the total remain unchanged. Positions, frequencies and the endpoints remain unchanged too.","All four statistics stay the same. The number of displayed rows can change.",["Mean","Median","Mode or modes","Range","Number of displayed rows"]);

section("Exit · counts and values",main,6,[48,49,50],
  "Keep the frequency, the value and the position distinct. Check the total, the middle rank or pair and the key before entering your results.");
ask("Exit · a short table","The values 0, 1, 2, 3, 4 have frequencies 2, 4, 2, 1, 1. Find their mean.",rows,[2,4,2,1,1,0],1.5,
  "Make a product for each row.","The total of the readings is 0 + 4 + 4 + 3 + 4 = 15.","The frequencies sum to 10. The mean is 1.5.");
ask("Exit · middle pair","Scores 0, 5, 10, 15, 20 occur 2, 4, 3, 2, 1 times. Find the median.",ranks,[2,4,3,2,1,0],7.5,
  "Locate positions 6 and 7.","The first six values include two zeros and four fives. The next value is 10.","The median is (5 + 10) ÷ 2 = 7.5.");
ask("Exit · the right key",decimal+"Give the mode and then its frequency.",stem,[29,1,0],[2.1,3],
  "Changing units affects the reading, not the number of times it occurs.","The three 1s on stem 2 represent three observations of 2.1.","The mode is 2.1 and its frequency is 3.","ordered");

export const frequencyDeck=assemble(course[61],groups,cards,{model:feed,seed:[6,0]},{
  hook:"Sixteen entries fit into five rows. How can you recover the total and the two middle values without writing all sixteen out again?",
  objective:"Calculate exact averages and ranges from ungrouped frequency data, including ordered and split stem-and-leaf diagrams.",
  success:"I can check both totals, find the rank of a median, test a missing frequency and read the same data with different keys.",
  codes:"C9.1 / E9.1 · C9.3 / E9.3 · C9.4 / E9.4",
  homework:"Create a five-row table with 16 observations and a median between two rows. Calculate the mean and range. Record 12 two-digit readings in a split stem-and-leaf display with a key, then explain how to recover their mode.",
  examples,
  notes:[
    ["Totals","For each observed value x, the frequency f counts occurrences. The sum of all f counts observations. The sum of all xf gives the total of the values."],
    ["Mean and mode","Mean = ~\\sum xf/\\sum f~. For a mode, report the value corresponding to a greatest frequency."],
    ["Median","Use the running frequency total to find the middle position or pair. Average the two middle values for an even count."],
    ["Range","Subtract the least observed value from the greatest. Ignore empty endpoint rows."],
    ["Stems","Keep leaves ordered and repeats visible. Show a key. Read both rows of a split stem before moving to the next stem."]
  ]
});
