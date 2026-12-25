import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-compare-and-question";

const sizes="s9SizeSurvey",bins="s9MedianBand",pair="s9TwinSamples";
const shoe="The ordered shoe sizes are 34, 35, 36, 36, 37, 37, 38, 38, 39, 39, 40, 40, 40, 40, 43, 44. ";
const grouped="Whole shoe sizes 34–36, 37–39, 40–42 and 43–45 have frequencies 4, 6, 4 and 2 respectively. ";
section("What does grouping hide?",reader,13,[1,2,4,6,7,9,10],
  "Raw data give exact values. Grouped data give counts in intervals. To estimate the mean, multiply each class midpoint by its frequency, add the products and divide by the total frequency. A modal class has the highest frequency. The most frequent single value may belong to a different class.",
  ["A small discrete table","Four scores lie from 1 to 3, and six from 4 to 6. Both endpoints count. Use midpoints 2 and 5. Estimate the mean by ~(4\\times2+6\\times5)/10=3.8~. The exact mean requires more information."]);
ask("Change a single reading",shoe+"Replace 44 by 54. Find the increases in the mean and the range, in that order. Would the median change?",sizes,[44,3,16,0],[0.625,10],
  "Find how much the sum changes, then share this among 16 sizes.","The sum increases by 10. The mean rises by ~10/16=0.625~. The minimum stays at 34 and the range increases by 10.","The two middle values, 38 and 39, are unchanged. The median stays at 38.5.","ordered");
ask("Find two middle values",shoe+"Give the exact median, then the mode.",sizes,[44,3,8,0],[38.5,40],
  "Average positions 8 and 9. Then count equal entries.","Those positions contain 38 and 39, so the median is 38.5.","Four entries are 40, more than for any other individual size.","ordered");
ask("A raw mean",shoe+"Find the exact mean.",sizes,[44,3,9,0],38.5,
  "Add equal entries in groups.","The first eight values sum to 291. The last eight sum to 325.","The mean is ~616/16=38.5~.");
ask("Form the classes",shoe+"Use intervals 34–36, 37–39, 40–42 and 43–45. Enter their four frequencies in order.",sizes,[44,3,7,0],[4,6,4,2],
  "Include both integer endpoints in each interval.","The first class has four items. The next includes two of each size 37, 38 and 39.","The final classes have four and two items. Check that ~4+6+4+2=16~.","ordered");
ask("The most frequent class",grouped+"Give the first and last whole sizes in the modal class.",sizes,[44,3,9,0],[37,39],
  "Look for the largest group count.","Six is the greatest frequency.","The six values occupy sizes 37 through 39 inclusive.","ordered");
ask("An estimated total",grouped+"Find the sum of midpoint × frequency across the four classes.",sizes,[44,3,2,0],620,
  "Average the endpoints of each class.","The midpoints are 35, 38, 41 and 44. The products are 140, 228, 164 and 88.","Adding gives an estimated sum of 620.");
ask("Read an estimate",grouped+"Calculate the estimated mean using midpoints.",sizes,[44,3,5,0],38.75,
  "The denominator counts shoes, not classes.","The midpoint products sum to ~140+228+164+88=620~.","Divide by 16 for an estimate of 38.75. Values inside each group need not be centred.");
ask("Recover the median class",grouped+"Which interval contains both central observations?",sizes,[44,3,8,0],"37–39",
  "Track the cumulative frequency.","The running totals are 4, 10, 14 and 16.","The second class contains positions 5 through 10, including 8 and 9.",["34–36","37–39","40–42","43–45"]);
ask("Regroup without resampling",shoe+"Regroup into 34–37, 38–41 and 42–45. Give the frequency of the new modal class and its midpoint.",sizes,[44,4,10,0],[8,39.5],
  "Each class now contains four possible integer sizes.","There are 6, 8 and 2 observations. The second group has the largest count.","Its midpoint is ~(38+41)/2=39.5~. Changing the grouping has changed the modal class.","ordered");
ask("Improve the conclusion",shoe+"For groups 34–36, 37–39, 40–42 and 43–45 the modal class is 37–39. Which claim is justified?",sizes,[44,3,12,0],"The mode lies outside the modal class",
  "Compare a single size frequency with a group frequency.","Size 40 occurs four times. No single size in the modal class occurs more than twice.","The individual mode is 40. The modal class collects many different observations and can exclude it.",["The mode has to be 38","Every class has equal frequency","The mode lies outside the modal class","The modal class gives the exact mean"]);

const classes="The classes A, B, C and D are ~0\\le x<10~, ~10\\le x<20~, ~20\\le x<30~ and ~30\\le x<40~. ";
const times=classes+"For travel times in minutes the frequencies are 3, 9, 6 and 2. ";
section("Locate the middle ranks",reader,9,[11,12,14,16],
  "For an odd total use the single middle rank. For an even total locate both middle ranks before averaging. The cumulative frequency is a running count. If a boundary falls between the two ranks, the grouped table alone may leave even the median class uncertain.",
  ["A split middle","Eight readings are below 10 and eight are at least 10. The middle readings are numbers 8 and 9. They could be 4 and 11, giving median 7.5, or 9 and 15, giving median 12. Both sets fit the counts."]);
ask("Locate the journeys",times+"Choose the class containing both middle travel times.",bins,[3,9,6,2,4,0],"B",
  "The 20 observations put the middle at ranks 10 and 11.","The cumulative counts are 3, 12, 18 and 20.","Class B holds ranks 4 through 12, so both middle times lie there.",["A","B","C","D"]);
ask("A boundary journey",times+"A further journey takes exactly 20 minutes. Enter the new frequencies of B and C, in that order.",bins,[3,9,6,2,0,0],[9,7],
  "Read the two signs on either side of 20.","B excludes its upper endpoint. C includes its lower endpoint.","Add one to C only. The revised frequencies are 9 and 7.","ordered");
ask("The midpoint of a continuous class",times+"Find the contribution of B to the estimated total time in minutes.",bins,[3,9,6,2,5,0],135,
  "Use the class boundaries rather than the last whole minute.","The midpoint of 10 to 20 is 15 minutes.","For nine observations the contribution is ~9(15)=135~ minutes.");
ask("Estimate a journey",times+"Find the estimated mean time in minutes.",bins,[3,9,6,2,5,0],18.5,
  "Multiply 5, 15, 25 and 35 by the matching counts.","The estimated total is ~15+135+150+70=370~ minutes.","Divide by 20 journeys to get 18.5 minutes.");
ask("A possible sample",times+"Suppose every journey lasts exactly 1 minute above its class lower boundary. Find the actual mean for this sample.",bins,[3,9,6,2,1,0],14.5,
  "Use 1, 11, 21 and 31 in place of the midpoints.","Each value is 4 minutes below the corresponding midpoint.","The mean is ~18.5-4=14.5~ minutes, with the same class counts.");
ask("Move within each band",times+"Move each time from 1 above its lower boundary to 9 above it. Enter the increase in the actual mean and the increase in the midpoint estimate.",bins,[3,9,6,2,1,0],[8,0],
  "Does any observation leave its class?","Every time increases by 8. The mean therefore increases by 8 too.","The frequencies and midpoints stay fixed, so the estimated mean changes by zero.","ordered");

const heats="Race A has times 12, 13, 13, 14, 14, 14, 15, 17 seconds. Race B has 9, 10, 12, 13, 15, 16, 18, 19 seconds. ";
section("Compare two distributions","lower-0862-s9-chart-choices",8,[17,18,19,20],
  "Compare centre and spread using the same units. Say exactly what the data support. Before making a prediction, ask how the observations were selected and whether the next result will come from comparable conditions.",
  ["A headline to improve","Two groups each have median 20. Their ranges are 4 and 15. The statement ‘both groups performed identically’ overlooks spread. A better summary reports their shared median and the different observed ranges."]);
ask("Compare the means",heats+"Find the mean time for A followed by the mean time for B.",pair,[1,4,0],[14,14],
  "Use all eight times in each group.","Both groups have total time 112 s.","Dividing each by 8 gives 14 s. A shared mean need not imply matching individual results.","ordered");
ask("Compare consistency",heats+"Using range as the measure, which race is more tightly clustered? Enter the range of A then the range of B, in seconds.",pair,[1,8,0],[5,10],
  "Compare largest minus smallest in each group.","For A the range is ~17-12=5~ s. For B it is ~19-9=10~ s.","A has the smaller observed range. Both groups have median 14 s.","ordered");
ask("Question a prediction",heats+"A reporter says the next winner must come from B. Which revision is supported?",pair,[1,1,0],"B had the fastest observed time, with no guarantee about the next race",
  "Separate a past result from a forecast.","The shortest time is 9 s in B. This observation gives no certainty about the next competition.","State which race had the fastest time and avoid a guarantee about a new sample.",["A will always win","B had the fastest observed time, with no guarantee about the next race","B has a lower mean","All times in B are shorter"]);
ask("Two illustrative years","Monthly mean temperatures in °C are A (5, 7, 9, 13, 17, 21, 23, 23, 18, 14, 9, 5) and B (6, 8, 12, 13, 19, 22, 24, 24, 20, 15, 10, 7). Give the increase in the unweighted mean as an exact fraction, then the change in range. Explain why these two years alone cannot establish a long-term trend.",pair,[2,3,0],["4/3",0],
  "Compare the totals of the twelve monthly means. Find both extreme pairs.","The totals are 164 and 180. The increase is ~16/12=4/3~ °C. The ranges are ~23-5=18~ and ~24-6=18~ °C.","The change in range is zero. Year B was warmer on this measure. Many comparable years would be needed to assess a sustained trend.","ordered");

section("Repair four claims",reader,11,[21,22,23,25,27,28],
  "When a claim uses the word ‘must’, try to build a different set of observations satisfying the same table. A counterexample can reveal exactly which part of a claim needs improving.",
  ["A range cannot be read exactly","For classes from 0 to below 10 and from 10 to below 20, with one value in each, both (1, 19) and (9, 10) fit. Their ranges are 18 and 1. The grouped counts alone cannot distinguish them."]);
ask("Claim 1 · Most frequent",classes+"The frequencies are 5, 4, 3 and 8. A pupil says D must contain the median because it is modal. Choose the modal class.",bins,[5,4,3,8,5,0],"D",
  "Compare individual frequencies first.","The four class counts have maximum 8.","D is the unique modal class. That step alone says nothing about the middle ranks.",["A","B","C","D"]);
ask("Claim 1 · Middle class",classes+"With counts 5, 4, 3 and 8, which class actually contains the median?",bins,[5,4,3,8,5,0],"C",
  "Compare ranks 10 and 11 with the running totals.","The cumulative frequencies are 5, 9, 12 and 20.","Ranks 10 and 11 both lie in C. This refutes the claim that the modal class must contain the median.",["A","B","C","D"]);
ask("Claim 2 · The split",classes+"Counts are 4, 6, 8 and 2. A pupil reports an exact median of 20. Select the classes containing the two central observations.",bins,[4,6,8,2,5,0],"B|C",
  "One rank is the last in its interval.","The cumulative totals are 4, 10, 18 and 20.","Rank 10 lies in B and rank 11 in C. Their exact values have been lost.",["A","B","C","D"]);
ask("Claim 2 · Two counterexamples",classes+"Counts are 4, 6, 8 and 2. Calculate the median if every value is 1 above its class start. Repeat for 9 above. Give the results in order.",bins,[4,6,8,2,1,0],[16,24],
  "The two central values come from B and C.","With offset 1 they are 11 and 21, giving median 16.","With offset 9 they are 19 and 29, giving 24. The grouped data cannot fix the median at 20.","ordered");
ask("Claim 3 · A range of 30",classes+"All four continuous classes are occupied. One possible data set consists of 0, 17, 24 and 39. What range does it produce?", "grpRange",[0,39],39,
  "Find the two extremes.","The minimum is 0 and maximum 39.","The range is 39. The difference of extreme class midpoints is only 30.");
ask("Claim 3 · Another range",classes+"Replace those observations by 9, 17, 24 and 30. What is the new range? Explain the risk of reporting an exact range from a grouped table.","grpRange",[9,30],21,
  "Each observation is still in its original class.","Now the maximum is 30 and minimum 9.","The range is 21, although every class still has one observation. Grouping concealed the change.");
ask("Claim 4 · Same midpoint estimate",classes+"For counts 2, 3, 3 and 2, a student calls the midpoint mean an exact answer. Find that midpoint estimate.",bins,[2,3,3,2,5,0],20,
  "Use each centre as the representative value.","The estimated sum is ~2(5)+3(15)+3(25)+2(35)=200~.","Dividing by 10 gives 20. It is an estimate unless the raw data confirm it.");
ask("Claim 4 · Improve the report",classes+"For counts 2, 3, 3 and 2, every observation could be at the lower limit of its class. Find the actual mean in that case.",bins,[2,3,3,2,0,0],15,
  "Replace each midpoint by its lower limit.","The possible sum is ~2(0)+3(10)+3(20)+2(30)=150~.","The mean is 15. Report the earlier 20 explicitly as an estimate based on midpoints.");

section("Rebuild a table",reader,12,[29,31,33,35,36,37],
  "Use a known total, a cumulative frequency or a midpoint sum to restore a missing frequency. Verify that it is a non-negative integer and that the completed table reproduces every given statistic.",
  ["One missing class","A class of midpoint 25 contributes the missing 100 to an estimated total. The frequency must be ~100/25=4~. Test it against the given number of observations as well."]);
ask("Table P · Missing count",classes+"There are 20 readings. Frequencies are 2, 5, x and 6. Find x.",bins,[2,5,1,6,5,0],7,
  "The frequency total counts readings once.","The known counts sum to 13.","The missing count is ~20-13=7~.");
ask("Table P · Check the mean",classes+"The completed counts are 2, 5, 7 and 6. Calculate the estimated mean.",bins,[2,5,7,6,5,0],23.5,
  "Use midpoints 5, 15, 25 and 35.","The weighted sum is ~10+75+175+210=470~.","There are 20 readings, giving ~470/20=23.5~.");
ask("Table Q · Running total",classes+"Counts are 4, y, 5 and 4. Exactly 11 readings are below 20. Find y.",bins,[4,1,5,4,5,0],7,
  "Below 20 means the first two classes.","The cumulative frequency at the end of B is ~4+y=11~.","So ~y=7~. A reading of exactly 20 would belong in C.");
ask("Table Q · Check the middle",classes+"Counts are 4, 7, 5 and 4. Select the median class.",bins,[4,7,5,4,5,0],"B",
  "There are twenty readings.","The tenth and eleventh observations fall between rank 5 and rank 11 inclusive.","Both are in B. The eleventh is its last observation.",["A","B","C","D"]);
ask("Table R · A weighted sum",classes+"Counts are 2, 4, z and 2. The sum of midpoint × frequency is 340. Find z.",bins,[2,4,1,2,5,0],8,
  "Subtract the known contributions before dividing.","Known classes contribute ~10+60+70=140~, leaving 200.","The missing midpoint is 25. Its frequency is ~200/25=8~.");
ask("Table R · Change the denominator",classes+"For counts 2, 4, 8 and 2 the midpoint sum is 340. Find the estimated mean.",bins,[2,4,8,2,5,0],21.25,
  "Count the data values, not just the rows.","There are ~2+4+8+2=16~ observations.","The estimate is ~340/16=21.25~.");
ask("Table S · Unknown total",classes+"Counts are 3, k, 5 and 2. The midpoint estimate is 18.75. Find k.",bins,[3,2,5,2,5,0],6,
  "Both the numerator and the denominator depend on k.","The weighted sum is ~210+15k~ and the count is ~10+k~. Thus ~210+15k=18.75(10+k)~.","Rearranging gives ~22.5=3.75k~, hence ~k=6~. Check ~300/16=18.75~.");
ask("Table S · Check both claims",classes+"Counts are 3, 6, 5 and 2. Select all correct statements.",bins,[3,6,5,2,5,0],"B is modal|Both middle ranks are in B",
  "Compare the peak with cumulative frequencies 3, 9, 14 and 16.","B has six observations, the greatest frequency. Ranks 8 and 9 are in B.","Neither the exact mean nor the exact median is forced to be a midpoint calculation.",["B is modal","Both middle ranks are in B","The median must be 15","The exact mean must be 18.75"]);
ask("One added observation",classes+"Counts are 3, 6, 5 and 2. Add one observation of 26. Enter the new total frequency and new midpoint sum.",bins,[3,6,5,2,5,0],[17,325],
  "The new observation lies in C.","The count rises from 16 to 17. Use midpoint 25 for the extra value.","The estimated sum rises from 300 to 325. An exact sum would increase by 26.","ordered");

section("Exit check",reader,7,[38,39,40],
  "Check how much information survives grouping. Give an exact frequency or rank when possible. Label each midpoint mean as an estimate.");
ask("Exit · Modal and median",classes+"Frequencies are 4, 3, 6 and 2. Which class contains the median?",bins,[4,3,6,2,5,0],"C",
  "Locate the central rank among 15 values.","Rank 8 comes after the first seven observations.","The third class contains ranks 8 to 13. The median belongs to C.",["A","B","C","D"]);
ask("Exit · A weighted mean",classes+"Frequencies are 1, 4, 3 and 2. Find the midpoint estimate of the mean.",bins,[1,4,3,2,5,0],21,
  "Calculate the four contributions.","They sum to ~5+60+75+70=210~.","Divide by 10 to obtain 21. This is an estimate.");
ask("Exit · Lost detail",classes+"Frequencies are 1, 4, 3 and 2. Which statistic is known exactly from this table?",bins,[1,4,3,2,5,0],"Number of readings below 20",
  "Imagine sliding a reading inside its original interval.","Raw values can change the range, mean and median while preserving each frequency.","The first two counts sum to 5. This is exactly the number below 20.",["Mean","Range","Number of readings below 20","Median value"]);

export const grouped9Deck=assemble(lowerLessons[200],groups,cards,{model:sizes,seed:[44,3,8,0]},{
  hook:"Could the most common shoe size fall outside the busiest size group? Regroup the very same shoes to find out.",
  objective:"Compare raw and grouped distributions using measures of centre and spread. Recover missing frequencies and evaluate claims about the data.",
  success:"I can locate middle ranks, calculate a midpoint estimate and use two possible samples to show what a grouped table cannot tell us.",
  codes:"9Ss.04 · 9Ss.05",
  homework:"Use the two illustrative temperature series from the lesson. Compare medians, modes and ranges. Group each in intervals of width 5 °C beginning at zero. Compare estimated and actual means. Give a partner one misleading headline to improve using your calculations.",
  examples,notes:[
    ["Mode","A modal class maximises a grouped frequency. Regrouping can change it."],
    ["Median","Use running totals to locate one middle rank or two. Check whether the two fall in the same class."],
    ["Mean","Multiply each midpoint by its frequency, sum and divide by the number of readings."],
    ["Range","The extreme classes usually leave several possible ranges."],
    ["Evidence","Quote centre and spread. Separate an observation in your sample from a prediction."]
  ]
});
