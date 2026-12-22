import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {QuartilesModel} from "./public-quartiles-tools";

const {groups,cards,examples,section,ask}=lessonCards<QuartilesModel>();
const spread="statistics-quartiles-and-spread",main="statistics-averages-and-range";
const rank="qtRanks",percent="qtPercent",ends="qtEnds",rule="qtRule",compare="qtCompare",ties="qtTies";
const scores="Scores are 21, 24, 24, 25, 27, 28, 28, 29, 30, 31, 32, 33, 34, 35, 37, 38, 39, 42, 47, 49. ";
const list="The observations are 5, 7, 7, 8, 9, 10, 10, 11, 12, 14, 14, 18. ";

section("Extended · split an ordered list",spread,8,[1,3,5,6],
  "Order the observations, keeping repeats. In an even-sized sample take the median of the lower half for Q1 and the median of the upper half for Q3. Q2 is the median of the whole sample.",
  ["A row of eight","For 2, 3, 7, 8, 10, 13, 15, 17, the lower half is 2, 3, 7, 8. Hence Q1 = 5. The overall median is 9 and the upper half gives Q3 = 14. The middle half spans 14 − 5 = 9."]);
ask("Choose the half first","The numbers 7, 12, 8, 4, 19, 21, 17 and 10 are ordered. Which four values form the lower half?",rank,[1,0,1],"4, 7, 8, 10",
  "Sort all eight, then split the list.","The ordered values are 4, 7, 8, 10, 12, 17, 19, 21.","The four smallest form the lower half. Their original positions are irrelevant.",["7, 12, 8, 4","4, 7, 8, 10","8, 10, 12, 17"]);
ask("The lower quartile","Use the median of the lower half to find Q1 for 4, 7, 8, 10, 12, 17, 19, 21.",rank,[1,1,1],7.5,
  "Look only at the first four observations.","The two central values in that half are 7 and 8.","Q1 = (7 + 8) ÷ 2 = 7.5.");
ask("Two different centres","For 4, 7, 8, 10, 12, 17, 19, 21 give the overall median and the upper quartile in that order. Take the median of the upper half for Q3.",rank,[1,1,3],[11,18],
  "Use a different central pair for each answer.","The overall median is (10 + 12) ÷ 2 = 11.","The upper half has middle values 17 and 19. Their mean is 18.","ordered");
ask("The middle span","A list of measurements has lower quartile 7.5 mm and upper quartile 18 mm. Calculate the interquartile range in millimetres.",rank,[1,1,1],10.5,
  "Calculate the gap between the two quartiles.","Interquartile range, or IQR, is Q3 − Q1.","18 − 7.5 = 10.5 mm.");
ask("Ten readings","Times in seconds are 23, 18, 15, 19, 12, 30, 17, 14, 22, 28. Use medians of halves. Give Q1, Q2 and Q3, in that order.",rank,[2,0,2],[15,18.5,23],
  "After sorting there are five values in each half.","The ordered list is 12, 14, 15, 17, 18, 19, 22, 23, 28, 30. The median is 18.5.","The third value of each half gives 15 and 23. Enter 15, 18.5, 23.","ordered");
ask("Twelve with repeats","For 3, 4, 4, 4, 6, 7, 7, 8, 9, 9, 10, 12, use the medians of the two halves to find the IQR.",rank,[3,1,3],5,
  "Keep all three copies of 4.","Q1 is the mean of positions 3 and 4, giving 4. Q3 is the mean of positions 9 and 10, giving 9.","The IQR is 9 − 4 = 5.");

section("Extended · percentiles and positions",spread,8,[7,8,10],
  "The 25th, 50th and 75th percentiles describe the lower quartile, median and upper quartile. Sample calculation rules vary. In the following rank experiment use the stated nearest-rank rule. Multiply the percentage by the count, divide by 100 and round a non-integer up.",
  ["First position reaching the target","For the 62nd percentile of a list of 20 using nearest rank, calculate ~0.62\\times20=12.4~. Read the 13th value. If the product were exactly 12, you would read the 12th value."]);
ask("Name the percentile","Which percentile is also called the upper quartile?",percent,[75,0],"75th",
  "A distribution can be described in four quarters.","The lower quartile corresponds to 25% and the median to 50%.","The upper quartile corresponds to 75%, leaving roughly a quarter above it.",["25th","50th","75th","100th"]);
ask("A position, not a score","Use nearest rank on 20 ordered observations. What position gives the 83rd percentile?",percent,[83,0],17,
  "Find the first position reaching the target.","83% of 20 is 16.6.","The first whole position at or above 16.6 is 17.");
ask("Read the seventeenth score",scores+"Use the nearest-rank rule to find the 83rd percentile.",percent,[83,1],39,
  "Multiply 20 by 0.83 and round up.","The position is 17. Count from the beginning of the ordered list, keeping both 24s and both 28s.","The 17th score is 39. The rank and the score are different quantities.");
ask("An integer position",scores+"Use nearest rank to find the 90th percentile.",percent,[90,0],42,
  "When the calculated rank is whole, use it directly.","~0.90\\times20=18~, so stay at rank 18.","The 18th score is 42.");
ask("The same percentile value",scores+"Using nearest rank, which targets give a score of 28? Select all that apply.",percent,[30,0],"30th|31st|35th",
  "The score 28 occupies two positions.","The 6th and 7th values are 28. The 30th percentile has rank 6, while the 31st and 35th have rank 7.","The 25th has rank 5 and the 36th has rank 8. Neither of those gives 28.",["25th","30th","31st","35th","36th"]);

section("Extended · test the endpoints",spread,7,[12,14,15],
  "Calculate both measures of spread. The range uses the two extreme values. The interquartile range describes the width of the middle half. Keep the rank convention fixed when making a comparison.",
  ["A long delay","An ordered list of eight waiting times ends in 18. Changing only that last reading to 60 increases the range by 42. Q3 uses positions 6 and 7 here, so this change leaves the IQR alone."]);
ask("Locate both spans",list+"Use medians of halves. Find the range and then the IQR.",ends,[5,18,0,8],[13,5.5],
  "The minimum and maximum are 5 and 18.","Range = 18 − 5 = 13. Q1 = (7 + 8) ÷ 2 = 7.5 and Q3 = (12 + 14) ÷ 2 = 13.","The IQR is 13 − 7.5 = 5.5. Enter 13, 5.5.","ordered");
ask("One very large reading",list+"Replace 18 by 50. By how much does the range increase?",ends,[5,18,1,8],32,
  "Only the upper endpoint moves.","The old range is 13. The new one is 50 − 5 = 45.","The increase is 45 − 13 = 32.");
ask("Look at the central positions",list+"If 18 becomes 50, which statistics stay the same? Use medians of halves and select all that apply.",ends,[5,50,1,8],"Median|Lower quartile|Interquartile range",
  "Check which ranks have changed.","Only position 12 changes. Q1 uses positions 3 and 4, the median uses 6 and 7, and Q3 uses 9 and 10.","The median, Q1, Q3 and IQR stay fixed. The total and therefore the mean increase, as does the range.",["Median","Mean","Lower quartile","Range","Interquartile range"]);
ask("Does one change always leave the IQR fixed?",list+"Replace 8 by 9. Using medians of halves, find the new IQR.",ends,[5,18,1,9],5,
  "This time change a reading that helps determine Q1.","The lower six become 5, 7, 7, 9, 9, 10. Their median is 8. Q3 is still 13.","The new IQR is 13 − 8 = 5. A change near a quartile can affect it.");

const odd="The ordered values are 2, 3, 5, 9, 10, 12, 17, 21, 26. ";
const tied="The scores are 2, 3, 3, 3, 3, 4, 5, 6, 7, 7, 7, 9. ";
section("Extended · explain the convention",spread,8,[16,18,20],
  "For an odd count find the overall median first. In these questions the rule is stated explicitly. Excluding the centre leaves two separate halves. Including it puts the centre into each half. Never swap rules halfway through a calculation.",
  ["Seven readings","For 2, 4, 5, 9, 11, 14, 20, the median is 9. Exclude 9 and the lower half gives Q1 = 4. Include 9 and the four lower values give Q1 = (4 + 5) ÷ 2 = 4.5. The rule explains the difference."]);
ask("One observation in the centre",odd+"Which observation is the median?",rule,[1,0,2],10,
  "There are nine observations.","Four values precede the centre and four follow it.","The fifth value is 10.");
ask("Leave the median out",odd+"Exclude the overall median from both halves. Find Q1 and Q3 in order.",rule,[1,0,1],[4,19],
  "Leave 10 out before finding the two smaller medians.","The lower half is 2, 3, 5, 9 with median 4. The upper half is 12, 17, 21, 26.","The upper middle pair is 17 and 21, so Q3 is 19.","ordered");
ask("Include the median",odd+"Include the overall median in each half. Find Q1 and Q3 in order.",rule,[1,1,3],[5,17],
  "Both five-value halves contain 10.","The third of the lower five is 5. The upper five are 10, 12, 17, 21, 26.","Their middle is 17. The requested pair is 5, 17.","ordered");
ask("Explain the difference",odd+"By how much does the IQR decrease when the rule changes from excluding to including the overall median in both halves?",rule,[1,0,3],3,
  "Use the same rule for the two quartiles before subtracting.","Excluding the middle gives IQR 19 − 4 = 15. Including it gives 17 − 5 = 12.","The decrease is 15 − 12 = 3.");
ask("Two reports",odd+"A report gives Q1 = 4 and Q3 = 19. A second gives Q1 = 5 and Q3 = 17. What should you establish before treating either calculation as an error?",rule,[1,1,1],"Whether the central observation was included in the halves",
  "Examine the middle of the lower four and then the middle of the lower five.","Excluding 10 gives the first report. Including it in both halves gives the second.","Use the specified convention and apply the same one to every sample being compared.",["Whether the values were printed in bold","Whether the central observation was included in the halves","Whether the maximum is even"]);
ask("A longer list","For 3, 5, 8, 10, 12, 12, 18, 19, 20, 24, 26 exclude the middle observation from both halves. Find the IQR.",rule,[2,0,1],12,
  "Exclude the sixth entry only. The fifth entry is also 12 and stays.","The lower five have median 8. The upper five are 18, 19, 20, 24, 26 with median 20.","The IQR is 20 − 8 = 12.");

section("Extended · ties at a cut",spread,7,[22,24,25],
  "Several readings can have the same value. Distinguish strictly below from at or below. A quarter of the positions need not mean exactly a quarter of the readings are strictly below Q1.",
  ["Count the ties","For 1, 2, 2, 2, 4, 5, 8, 9 the lower half has median 2. One score is strictly below 2 and four are at most 2. Both counts describe the same list."]);
ask("Many threes",tied+"Find Q1 and Q3 using medians of halves, in order.",ties,[3,0],[3,7],
  "There are six values in each half.","The third and fourth observations are both 3.","The ninth and tenth are both 7. The quartiles are 3 and 7.","ordered");
ask("Two ways to count",tied+"How many readings are strictly below 3, and how many are at most 3? Give the counts in that order.",ties,[3,0],[1,5],
  "For the second count include all four copies of 3.","Only the score 2 is strictly below 3.","Including equality adds four observations, so the answers are 1 and 5.","ordered");
ask("Inside the closed interval",tied+"What fraction of all scores lie between 3 and 7 inclusive?",ties,[7,1],"5/6",
  "Count instead the observations outside the interval.","Only 2 and 9 are outside, so there are 10 scores inside out of 12.","The fraction is 10/12 = 5/6. Tied observations at both ends count.");
ask("A claim about 75%",tied+"Q3 is 7. A pupil concludes that exactly 75% of the observations are strictly below 7. Why does this fail?",ties,[7,0],"Only eight of the twelve scores are strictly below 7",
  "Compare the counts with and without the three scores of 7.","Eight observations are below 7 and eleven are at most 7.","Exactly 75% would mean nine observations. The tied scores prevent that strict count.",["The upper quartile must be the maximum","Only eight of the twelve scores are strictly below 7","A quartile cannot be a repeated value"]);

const deliveries="Delivery times in minutes are A: 4, 7, 8, 8, 10, 10, 11, 14 and B: 3, 5, 6, 8, 8, 11, 12, 15. ";
const quiz="The quiz scores are A: 4, 9, 11, 12, 14, 15, 17, 20 and B: 6, 9, 10, 11, 13, 14, 15, 16. ";
const wait="Waiting times in minutes are A: 2, 7, 8, 9, 9, 10, 11, 18 and B: 5, 6, 7, 8, 10, 11, 12, 13. ";
section("Compare a typical value and spread",main,8,[26,28,30],
  "Compare the same quantities in the same units. The median describes a central observation. For the Extended comparisons use medians of halves to measure the spread of each middle half.",
  ["Two delivery services","If a service has median 12 minutes and IQR 6 minutes while another has median 14 and IQR 3, the first has the shorter median time. The second has the smaller spread in its middle half."]);
ask("A central delivery",deliveries+"Give the median times for A and B in minutes, in that order.",compare,[1,0,0],[9,8],
  "Use positions 4 and 5 for each group.","For A the mean of 8 and 10 is 9. For B both middle times are 8.","The two medians are 9 and 8 minutes. B has the shorter median time.","ordered");
ask("Extended · the first service",deliveries+"For service A, find the lower and upper quartiles, in order.",compare,[1,1,0],[7.5,10.5],
  "Use the four lower times and four higher times for A.","The lower middle pair is 7 and 8. The upper middle pair is 10 and 11.","Their averages are 7.5 and 10.5 minutes.","ordered");
ask("Extended · how much narrower?",deliveries+"By how many minutes is A’s IQR smaller than B’s?",compare,[1,1,0],3,
  "Use the same convention for both samples.","For A the IQR is 10.5 − 7.5 = 3. For B it is 11.5 − 5.5 = 6.","The difference is 6 − 3 = 3 minutes.");
ask("Extended · choose for a purpose","Service A has median 9 minutes and IQR 3 minutes. Service B has median 8 minutes and IQR 6 minutes. A manager wants the smaller spread in the middle half. Which should be chosen?",compare,[1,1,1],"A because its IQR is smaller",
  "The manager is asking about spread.","The IQR compares the middle halves. A spans 3 minutes compared with 6 for B.","Choose A under this criterion. B would win on median speed.",["B because its median is lower","A because its IQR is smaller","Both are equally consistent"]);
ask("How far can we generalise?","Only eight deliveries for each service were timed, all at midday on one street. What would most improve a comparison of city-wide delivery times?",compare,[1,0,1],"Time comparable deliveries across districts and times of day",
  "Identify what the sample omits.","One street and one time of day exclude many traffic and distance conditions.","Comparable deliveries over a wider range of locations and times give better evidence about the city.",["Time comparable deliveries across districts and times of day","Remove every slow delivery","Record the shortest time only"]);

section("Extended · which spread matters?",spread,8,[31,33,35],
  "Look at the middle half and the endpoints separately. State whether you mean range or IQR when describing consistency. Use medians of the two halves throughout.",
  ["A possible reversal","Group A has range 22 and IQR 4. Group B has range 15 and IQR 6. Group A spans more overall. Its middle half spans less. Both statements can be true."]);
ask("Quiz medians",quiz+"How much greater is the median of A than the median of B?",compare,[2,0,0],1,
  "Find both middle pairs.","A has median (12 + 14) ÷ 2 = 13. B has median (11 + 13) ÷ 2 = 12.","The difference is 1 point.");
ask("Quiz spreads",quiz+"Find the IQRs of A and B in that order.",compare,[2,1,0],[6,5],
  "The medians of positions 1–4 and 5–8 give the quartiles.","A has quartiles 10 and 16. B has quartiles 9.5 and 14.5.","The IQRs are 16 − 10 = 6 and 14.5 − 9.5 = 5.","ordered");
ask("Same typical wait",wait+"Give the median waiting time for each queue, A first.",compare,[3,0,1],[9,9],
  "Use the two middle times in each list.","A has 9 and 9 in positions 4 and 5. B has 8 and 10.","Both medians are 9 minutes.","ordered");
ask("A range comparison",wait+"How much larger is the range of A than that of B, in minutes?",compare,[3,0,0],8,
  "Compare the two extreme times within each queue.","The range for A is 18 − 2 = 16 minutes. For B it is 13 − 5 = 8 minutes.","The difference is 8 minutes.");
ask("Two legitimate conclusions",wait+"Select every statement that these samples support.",compare,[3,1,1],"A has the smaller IQR|B has the smaller range|The medians agree",
  "Calculate the two quartiles in each row.","A has IQR 10.5 − 7.5 = 3 and range 16. B has IQR 11.5 − 6.5 = 5 and range 8.","Both medians are 9. A has a narrower middle half while B has a smaller overall range. Neither fact predicts every future wait.",["A has the smaller IQR","B has the smaller range","The medians agree","A will always give a shorter wait"]);

section("Exit · name the rule",spread,6,[36,37,38],
  "State the rank rule you are using. Check the units of an IQR and make one comparison that fits the evidence.");
ask("Exit · a nearest rank",scores+"Using nearest rank, find the 62nd percentile.",percent,[62,0],34,
  "Calculate the position, then read the value.","62% of 20 is 12.4. Round up to rank 13.","The 13th value is 34.");
ask("Exit · exclude the centre",odd+"Exclude the median when splitting the sample. Find the IQR.",rule,[1,0,2],15,
  "Use the middle pair in each group of four.","Q1 = (3 + 5) ÷ 2 = 4 and Q3 = (17 + 21) ÷ 2 = 19.","The difference is 19 − 4 = 15.");
ask("Exit · one comparison","Team A has median score 13 and IQR 6. Team B has median 12 and IQR 5. Select the supported comparison.",compare,[2,1,1],"A has a higher median and a wider middle half",
  "Compare like measures, using the same convention for both groups.","13 exceeds 12, and 6 exceeds 5.","A has a higher median but its middle half also spans one extra point.",["A has a higher median and a wider middle half","B has a higher median and a smaller IQR","A scores higher on every attempt"]);

export const quartilesDeck=assemble(course[63],groups,cards,{model:ends,seed:[5,18,0,8]},{
  hook:"One journey takes far longer than all the others. Can the range double while the middle half stays exactly where it was?",
  objective:"Use a stated rank convention, calculate quartiles and the interquartile range, and compare typical values and spread in context.",
  success:"I can distinguish a position from a value, handle ties and explain how the conclusions depend on the measure and the sample.",
  codes:"C9.2 / E9.2 · E9.3",
  homework:"Record twelve measured lengths. Calculate the quartiles using medians of the halves. Change only the largest value and compare the range and IQR. Write a second list with the same median and a different IQR.",
  examples,
  notes:[
    ["Ordered positions","Keep repeated readings. Q2 is the overall median. The lower and upper quartiles describe the 25th and 75th percentiles."],
    ["Quartile rule","For even samples use medians of halves here. For odd samples check whether the middle reading is left out or included in both halves."],
    ["Percentile experiment","Only when nearest rank is specified, take the first position reaching p% of the sample. Keep an integer position or round up."],
    ["Spread","IQR = Q3 − Q1 measures the span of the middle half. Range uses the two endpoints. Ties can change the count strictly below a quartile."],
    ["Compare","Give numerical evidence about centre and spread in the original units. Keep the same convention for both samples and qualify predictions."]
  ]
});
