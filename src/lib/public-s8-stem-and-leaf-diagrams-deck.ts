import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-tables-charts";

const compare="lower-0862-s8-compare-data",stem="s8BuildStem",pair="s8BackToBack";
const first=[1,0,0,0,24,0],second=[2,0,1,0,36,0],third=[3,0,1,0,33,0];
const race="Times in seconds are 24, 13, 30, 19, 24, 31, 20, 27, 12, 26. ";
const scores="The scores are 37, 45, 28, 40, 32, 41, 37, 34, 39, 37, 30. ";
const trees="Heights in cm are 53, 18, 22, 51, 16, 49, 13, 24, 20, 20, 57, 45. ";
section("Build an ordered diagram",reader,10,[1,2,4,6],
  "Choose a stem for the leading digits and one leaf for the final digit. Keep a copy of every repeated leaf. Include a key with units and write the rows in increasing stem order.",
  ["A zero still counts","For 18, 10, 18 and 21 use the key 1 | 8 means 18. Write 1 | 0 8 8 and 2 | 1. The four leaves recover the four original values."]);
ask("Split the digits","The key reads 2 | 4 means 24 seconds. A time of 27 seconds is added. Give its stem first and then its leaf.",stem,first,[2,7],
  "Use the same place values as the key.","The tens digit is 2 and the units digit is 7.","Write 2 | 7.","ordered");
ask("Collect the teens",race+"Write the leaves on stem 1 in ascending order using the key 1 | 2 means 12 seconds.",stem,first,[2,3,9],
  "Find every time from 10 to 19 seconds.","These times are 13, 19 and 12 seconds.","Keep the units digits and order them as 2, 3, 9.","ordered");
ask("Keep the repeats",race+"How many copies of leaf 4 belong on stem 2 when a leaf represents one second?",stem,first,2,
  "Find every occurrence of 24.","The first and fifth times are both 24.","Write the leaf twice.");
ask("Order the twenties",race+"Give the ordered leaves on stem 2 for the times from 20 to 29 seconds. One leaf unit represents one second.",stem,first,[0,4,4,6,7],
  "Keep both copies of 24 and include 20.","The ordered times are 20, 24, 24, 26 and 27.","The row is 2 | 0 4 4 6 7.","ordered");
ask("Read the final stem",race+"Using tens as stems, how many leaves belong on stem 3?",stem,first,2,
  "Include 30 as well as values above 30.","The times beginning with 3 are 30 and 31.","Stem 3 contains two leaves, 0 and 1.");
ask("Check your count",race+"Draw a complete ordered diagram. How many leaves should be present altogether?",stem,first,10,
  "Add the row counts instead of the digits themselves.","The rows have 3, 5 and 2 leaves.","Their total is 10, matching the length of the list.");
section("Recover the distribution",compare,9,[7,9,11,12],
  "An ordered diagram keeps the original observations. Use the ordered positions to find a median, repeated values for a mode and the two extremes for the range.",
  ["Read across rows","The rows 1 | 2 4 4 and 2 | 1 5 with unit leaves give 12, 14, 14, 21 and 25. There are five values. The median and mode are both 14. The range is 13."]);
ask("Find the smallest",scores+"Make a stem-and-leaf diagram with unit leaves. What is the smallest score?",stem,second,28,
  "Find the first non-empty row and its first leaf.","The stem is 2 and its leaf is 8.","The smallest score is 28.");
ask("Find the largest",scores+"What is the largest score?",stem,second,45,
  "Read the last leaf of the last ordered row.","The forties row ends with 5.","This represents a score of 45.");
ask("Read the range",scores+"Find the range of scores.",stem,second,17,
  "Subtract the first ordered value from the last.","The two extremes are 28 and 45.","The range is ~45-28=17~.");
ask("Where is the median?",scores+"Which position from the start of the ordered list contains the median? Enter the position number.",stem,second,6,
  "Count the observations and include repeated digits.","There are eleven scores.","The middle is at position ~(11+1)/2=6~.");
ask("Value at the centre",scores+"Find the median score.",stem,second,37,
  "Read the sixth observation including the earlier stem.","The first six are 28, 30, 32, 34, 37 and 37.","Position six contains 37.");
ask("Frequency of the mode",scores+"Give the mode and then its frequency.",stem,second,[37,3],
  "A repeated leaf represents the same value only on the same stem.","Stem 3 has three copies of leaf 7.","The mode is 37 and its frequency is 3.","ordered");

section("Leave space for a gap",reader,9,[13,14,16,18],
  "Write consecutive stems even if a row has no leaves. An empty row shows a gap in the observations. A zero leaf records an observation ending in zero.",
  ["An empty row","For 19, 22, 40 and 45 the stems are 1, 2, 3, 4. Stem 3 has no leaves. Stem 4 has 0 and 5. A zero on stem 3 would wrongly add 30."]);
ask("An empty stem",trees+"Make a diagram with tens as stems. Which stem between the first and last must be left empty?",stem,third,3,
  "Check all decades from the teens to the fifties.","There are readings in the teens, twenties, forties and fifties.","No value lies between 30 and 39 cm. Leave stem 3 empty.");
ask("Two zeros",trees+"The key is 2 | 4 means 24 cm. How often does leaf 0 appear on stem 2?",stem,third,2,
  "A zero is a real digit on this row.","There are two plants of height 20 cm.","Both are recorded as 2 | 0.");
ask("Top two rows",trees+"How many plants are at least 40 cm tall?",stem,third,5,
  "Read the stems 4 and 5.","Stem 4 has two leaves and stem 5 has three.","There are five plants in these rows.");
ask("Median across a display",trees+"Give the two middle heights in cm in increasing order.",stem,third,[22,24],
  "The ordered list has twelve values. Locate positions 6 and 7.","The first seven are 13, 16, 18, 20, 20, 22, 24.","The middle pair is 22 and 24.","ordered");
ask("A value between leaves",trees+"Find the median height in cm.",stem,third,23,
  "Average the two middle readings.","The middle observations are 22 cm and 24 cm.","Their mean is 23 cm. It need not appear as a leaf.");
ask("Move into the gap",trees+"One extra plant is 33 cm tall. Find the new median in cm.",stem,[3,0,1,0,33,0],24,
  "Insert 3 | 3 into the blank stem and recount.","The new middle is position 7 of 13. The added height comes after that position.","The seventh reading is still 24 cm.");
section("Read the key before the digits",reader,10,[19,21,23,24],
  "The digits in a stem-and-leaf diagram need a key. A leaf may represent units, tenths or tens. Keep the same scale for all entries in a diagram.",
  ["Same ink, different data","With key 3 | 1 means 3.1 g, a row 3 | 0 1 7 represents 3.0, 3.1, 3.7 g. With key 3 | 1 means 310 g the same digits mean 300, 310, 370 g."]);
const decimal=[4,1,1,0,32,0],tens=[4,2,1,0,32,0];
const masses="Masses in grams are 4.4, 3.2, 2.8, 3.6, 3.1, 3.5, 2.9, 3.3, 3.8 and 3.4. ";
ask("A decimal key","A diagram uses the key 2 | 8 means 2.8 g. What mass in grams does 3 | 6 represent?",stem,decimal,3.6,
  "Each step in the leaf digit adds one tenth.","The stem gives 3 whole grams.","Leaf 6 adds six tenths, giving 3.6 g.");
ask("Code a decimal",masses+"With key 2 | 8 means 2.8 g, give the stem and leaf for the greatest mass in that order.",stem,decimal,[4,4],
  "Find the highest measurement.","The highest mass is 4.4 g.","Stem 4 and leaf 4 give 4 | 4.","ordered");
ask("Decimal median",masses+"Find the median mass in grams.",stem,decimal,3.35,
  "Find positions 5 and 6 in the ordered diagram.","The middle masses are 3.3 g and 3.4 g.","Their mean is 3.35 g.");
ask("Average the masses",masses+"Find the mean mass in grams.",stem,decimal,3.4,
  "Use the key to recover the actual masses first.","The ten masses total 34 g.","The mean is ~34/10=3.4~ g.");
ask("A key for hundreds","A diagram of distances has key 2 | 8 means 280 m. Read 4 | 4 in metres.",stem,tens,440,
  "One leaf unit means ten metres.","The stem supplies 400 m and the leaf supplies 40 m.","The distance is 440 m.");
ask("Same digits, new scale","An ordered diagram starts at 2 | 8 and ends at 4 | 4. The key is 3 | 2 means 320 m. Find the range in metres.",stem,tens,160,
  "Convert both extreme codes to distances.","The smallest distance is 280 m. The largest is 440 m.","Their difference is 160 m.");
section("Compare two groups",compare,10,[25,27,28,29,31],
  "Two sets can share a column of stems. On either side start with the leaf nearest the stem and read outwards. Count the middle positions separately. Compare both centrality and spread.",
  ["Read the left side","With whole-number values, a row 9 4 1 | 2 | 3 5 means 21, 24, 29 on the left and 23, 25 on the right. Each side is read from the stem outwards."]);
const clubs="Club L records 25, 27, 28, 29, 29, 30, 32, 40. Club R records 17, 20, 23, 27, 31, 35, 41, 46. ";
const together=[5,6,0,0];
ask("Leaves on the left",clubs+"Draw a back-to-back diagram with tens as stems. Which leaf is nearest stem 2 on the left?",pair,together,5,
  "Place the smallest value in the twenties nearest the shared stem.","The first twenties value for L is 25.","Its leaf is 5.");
ask("Leaves on the right",clubs+"How many leaves are on the right of stem 3 in a diagram with unit leaves?",pair,together,2,
  "Look for R’s values from 30 to 39.","R has 31 and 35 in this row.","The row contains two leaves.");
ask("Compare the centres",clubs+"Enter the median of L followed by the median of R.",pair,together,[29,29],
  "Use positions 4 and 5 in each set.","For L average 29 and 29. For R average 27 and 31.","Both medians are 29.","ordered");
ask("Compare the spreads",clubs+"Which group has more consistent scores if consistency means smaller range?",pair,together,"Club L",
  "Find each difference between greatest and least values.","L has range 15, while R has range 29.","L has the smaller range.",["Club L","Club R","Both equal"]);
ask("A surprising mean",clubs+"The sum for each group is 240. Find the mean score for each club. Enter one value as the means are equal.",pair,together,30,
  "The two totals come from equal numbers of members.","Each club has eight scores.","Both means are ~240/8=30~.");
ask("Most frequent score",clubs+"Which score occurs more than once in L?",pair,together,29,
  "Read the repeated leaf on the left.","On stem 2, leaf 9 occurs twice.","The repeated score is 29.");
ask("An overclaim",clubs+"Which statement does the evidence support?",pair,together,"The medians agree but the ranges differ",
  "Centre and spread are separate features.","The two middle pairs have equal means, while the extremes differ.","Both medians are 29. The ranges 15 and 29 differ.",["The full scores are identical","The medians agree but the ranges differ","R has the smaller range"]);
section("Check a new entry",compare,6,[32,34],
  "When a new value arrives, revisit the order, the number of leaves and the extreme positions. The median and range need not change together.",
  ["Add a repeat","For 4, 7, 9 the median is 7 and the range is 5. Add another 7. The middle two values now agree, and the extremes stay fixed."]);
const short="The readings are 8, 10, 8, 15, 7, 12, 19, 20, 12, 13, 8, 16. ";
ask("A zero stem",short+"With key 1 | 2 means 12, how many leaves belong to stem 0?",stem,[7,0,0,0,8,0],4,
  "Use stem 0 for one-digit readings.","The readings below 10 are 7, 8, 8 and 8.","Four leaves are needed.");
ask("Remove one repeated value",short+"One occurrence of 8 is deleted. Find the new median.",stem,[7,0,1,0,8,0],12,
  "Cross out one 8 on paper and count to position six.","The new first six values are 7, 8, 8, 10, 12 and 12.","The new median is 12.");
ask("An extra extreme",short+"Insert 35. By how much does the range increase?",stem,[7,0,1,0,35,0],15,
  "The smallest value remains fixed.","The maximum increases from 20 to 35.","The range increases by 15.");
section("Exit check",compare,6,[35,36,37],"Use a clear key and count all the leaves before comparing centre and spread.");
ask("Exit · Read the key","The key is 4 | 5 means 4.5 seconds. What time in seconds does 3 | 7 represent?",stem,[2,1,1,0,37,0],3.7,
  "A leaf is worth one tenth of a second.","The stem represents three whole seconds.","The time is 3.7 seconds.");
ask("Exit · Keep every leaf",race+"How many times are greater than or equal to 24 seconds?",stem,first,6,
  "Begin with both copies of 24.","The qualifying times are 24, 24, 26, 27, 30 and 31 seconds.","There are six times.");
ask("Exit · Difference of ranges",clubs+"By how much is the range of R greater than the range of L?",pair,together,14,
  "Use the smallest and largest values of each club.","The two ranges are ~46-17=29~ and ~40-25=15~.","The difference is ~29-15=14~.");

export const stemLeaves8Deck=assemble(lowerLessons[166],groups,cards,{model:stem,seed:[1,0,0,0,24,0]},{
  hook:"Two diagrams have identical rows of digits. How could one show distances a hundred times as large as the other?",
  objective:"Build and read ordered stem-and-leaf diagrams, interpret different keys and use back-to-back diagrams to compare two distributions.",
  success:"I can keep repeats and empty stems, recover values in the right units and compare both a typical value and the spread.",
  codes:"8Ss.03 · 8Ss.04",
  homework:"Draw the club diagrams back to back. Invent an eight-score group with the same median as L and a smaller range. Use a key and explain whether the mean also has to stay fixed.",
  examples,notes:[
    ["Key","State what one stem and one leaf represent, including the unit."],
    ["Order","Sort leaves outwards from the stem. Keep every repeat."],
    ["Gap","An empty row means no values. A zero leaf is a value."],
    ["Median","Find the middle observation or average the middle pair."],
    ["Range","Subtract the smallest actual value from the largest."]
  ]
});
