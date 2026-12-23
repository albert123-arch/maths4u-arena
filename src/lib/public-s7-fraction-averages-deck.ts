import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-fraction-links",sums="lower-0862-s7-calculating-fractions",data="lower-0862-s7-averages-range";

section("Five practice runs",reader,12,[1,2],"Order the times for a robot to cross a mat. Decide what the mean, median, mode and range tell you about its runs.",
  ["Build a reference set","For times of 10, 12, 12, 12 and 14 twelfths of a minute the total is 60 twelfths. Sharing equally gives 12 twelfths or 1 minute. The middle and the most common time are also 1 minute. The range is ~4/12=1/3~ minute."]);
ask("The first robot","Robot A crosses a mat in ~1~, ~\\frac54~, ~1~, ~\\frac34~ and ~1~ minutes. Write the times in order. Enter the mean, median, mode and range in minutes, in that order. Mark the mean on a bar diagram.","s7FiveReadings",[12,15,12,9,12,0],[1,1,1,"1/2"],
  "Measure each time in twelfths of a minute. Which time repeats?","In twelfths the list is 9, 12, 12, 12, 15. The total is 60, so the mean is 12 twelfths. The middle and the most common reading are both 12 twelfths.","All three averages are 1 minute. The range is ~15/12-9/12=1/2~ minute.","ordered");
ask("A slower crossing","Robot B takes ~1\\frac12~, ~1\\frac16~, ~1\\frac12~, ~1\\frac56~ and ~1\\frac12~ minutes. Estimate the total. Enter the exact total and then the common value of its three averages and the range, all in minutes.","s7FiveReadings",[18,14,18,22,18,0],["15/2","3/2","2/3"],
  "The two different times lie the same distance either side of a repeated time.","Five runs near one and a half minutes take about seven and a half minutes. The ordered readings in twelfths are 14, 18, 18, 18, 22. Pair the ends. The exact sum is ~90/12=7\\frac12~.","The mean is ~7\\frac12\\div5=1\\frac12~ minutes, also the median and mode. The range is ~8/12=2/3~ minute.","ordered");

section("Design the test",sums,23,[3,4,5],"Hold the centre fixed, design a wider spread and find a counterexample. Keep a table of your five times and all four statistics after each change.",
  ["A balanced move","Begin with 8, 12, 12, 12, 16 twelfths of a minute. Change 8 to 6 and 16 to 18. The changes cancel in the total. The three middle times stay fixed. The range grows by four twelfths."]);
ask("Set a new range","Keep three runs at ~1\\frac12~ minutes. Choose one shorter time and one longer time so that the mean stays at ~1\\frac12~ minutes and the range is one minute. Enter the shortest and longest times in minutes. Justify why there is only one pair.","s7FiveReadings",[14,18,18,18,22,1],[1,2],
  "The two new times must still total three minutes.","The pair must balance about ~1\\frac12~. A gap of one minute splits into two equal half-minute changes from that centre.","The times must be 1 and 2 minutes. Moving either end alone would change the mean. The median and mode remain ~1\\frac12~.","ordered");
ask("Use fewer repeats","Four of five times in minutes are ~\\frac34~, ~\\frac{11}{12}~, 1 and 1. The mean must be 1 minute. Find the missing time. Enter it and the range in minutes. Use the ordered list to check whether the median and mode also equal 1.","s7FiveReadings",[9,11,12,12,12,0],["4/3","7/12"],
  "Five times with mean 1 must total 60 twelfths.","The known readings add to ~9+11+12+12=44~ twelfths. The missing 16 twelfths give ~1\\frac13~ minutes.","The range is ~16/12-9/12=7/12~ minute. The third value is 1 and only 1 repeats.","ordered");
ask("Test a prediction","Ben says that keeping the total fixed keeps all three averages fixed. Compare Robot A with a new set of 8, 10, 10, 12 and 20 twelfths of a minute. Enter the new mean, median and mode in minutes. Explain whether this is a counterexample.","s7FiveReadings",[8,10,10,12,20,0],[1,"5/6","5/6"],
  "Check the total before comparing the third value and the most frequent value.","The total is still 60 twelfths for five runs. The mean stays at 1 minute. The third reading is 10 twelfths and it is also the only repeated reading.","Both median and mode are now ~5/6~ minute. One such list disproves the prediction.","ordered");

section("Report to the robotics team",data,15,[6],"Compare larger samples and give a recommendation supported by the counts. Show your own five-run design alongside the report.",
  ["From five runs to a hundred","Suppose 10 runs last half a minute, 80 last one minute and 10 last one and a half minutes. The total time is ~5+80+15=100~ minutes. The mean, median and mode are 1. The range is 1 minute, even though 80 runs have exactly the same time."]);
ask("Which controller is more reliable?","For each controller the possible times are ~\\frac34~, 1 and ~1\\frac14~ minutes. Controller P records 12, 76 and 12 runs at these times. Q records 30, 40 and 30. Verify the common mean, median, mode and range. Enter the mean and range in minutes, then the number of extra runs that P finishes in exactly one minute compared with Q. Recommend a controller for hitting that exact time.","s7SpreadRows",[12,3,12,0],[1,"1/2",36],
  "Pair a slow run with a fast one. For Q put the count at each end to 30.","Each outside pair totals 2 minutes. Both totals are 100 minutes for 100 trials. Ranks 50 and 51 and the most common time are 1 minute for both. Both ranges are ~5/4-3/4=1/2~ minute.","The four statistics match, yet P hits the target ~76-40=36~ more times. Recommend P for this goal on the evidence of these trials.","ordered");

section("Independent check",sums,10,[7,8,9],"Show what must stay the same and what can change. Give times as fractions of a minute where necessary.");
ask("Exit · complete the pair","A set of five times has mean ~1\\frac14~ minutes. Three times equal the mean and the shortest is ~\\frac56~ minute. Enter the longest time and the range in minutes.","s7FiveReadings",[10,15,15,15,15,0],["5/3","5/6"],
  "The shorter end is five twelfths below the mean.","Add five twelfths to ~15/12~ to get ~20/12=5/3~ minutes.","The range is ~20/12-10/12=10/12=5/6~ minute.","ordered");
ask("Exit · no unique mode","For times of 9, 9, 12, 15 and 15 twelfths of a minute, give the two modes in increasing order in minutes, followed by the median in minutes.","s7FiveReadings",[9,9,12,15,15,0],["3/4","5/4",1],
  "Two different readings tie for the highest frequency.","The 9 and 15 each occur twice. The modes are ~9/12=3/4~ and ~15/12=5/4~ minutes.","The middle time is ~12/12=1~ minute.","ordered");
ask("Exit · find the switch","In 100 runs the times are 1, ~1\\frac12~ and 2 minutes. The shortest and longest times have the same frequency. Find the smallest count at each end that makes each end more common than the middle. Enter that count, then the middle count.","s7SpreadRows",[18,6,32,0],[34,32],
  "Try 33 runs at each end and then one more at each end.","With 33 at each end the middle count is ~100-66=34~. Any smaller end count makes the middle count even higher.","With 34 at each end, ~100-68=32~ remain in the middle. Both end counts now exceed 32.","ordered");

export const fractionAveragesDeck=assemble(lowerLessons[38],groups,cards,{model:"s7FiveReadings",seed:[12,15,12,9,12,0]},{
  hook:"Two robots have the same mean, median and mode. Can one still have a much bigger gap between its fastest and slowest runs?",
  objective:"Order fractional readings, estimate and add mixed times, and use the mean, median, mode and range to test a design and defend a recommendation.",
  success:"I can build two sets with the same three averages, prove how their ranges differ and explain what the four statistics miss.",
  codes:"7Nf.06 · 7Nf.02 · 7Ss.04 · TWM.04",
  homework:"Prepare a one-page report with two new sets of five times. Keep all three averages equal to one and a quarter minutes but double the range. Give the ordered times, your check totals and one diagram. Explain which statistic or count you would use to describe reliability and why.",
  examples,notes:[
    ["Units","One twelfth of a minute is five seconds. Keep all readings in the same units until the last step."],
    ["Mean","Multiply the desired mean by the number of trials to get the total needed. Equal and opposite changes keep it fixed."],
    ["Median and mode","Order the times for the middle value. Count repeats for the mode. Check both again when the readings change."],
    ["Spread","The range uses only the largest and smallest values. Two sets with equal ranges can have very different counts near the centre."]
  ]
});
