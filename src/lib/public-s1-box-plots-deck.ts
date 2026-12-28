import {advancedLessons} from "./public-advanced-lessons";
import type {S1BoxPlotsModel} from "./public-s1-box-plots-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1BoxPlotsModel>();
const five="s1BoxFive",probe="s1FenceProbe",rule="s1WhiskerRule",compare="s1BoxCompare",hidden="s1HiddenMean";
const start=(...v:number[])=>[...v,0];


section("Draw from five landmarks",undefined,10,[1,2,4,5],
  "Order the observations. For the raw samples here take the medians of the halves, leaving out a lone middle observation. Draw a box from the lower to the upper quartile, mark the median and use whiskers to the minimum and maximum unless a modified rule is stated. All positions belong on one linear scale.",
  ["Seven visits","In order the durations in minutes are 4, 7, 9, 13, 17, 18, 31. The middle value is 13. The half medians are 7 and 18. On a time axis draw the box from 7 to 18 with a mark at 13. Extend the whiskers to 4 and 31."]);
ask("Supply five plotting positions","The times in seconds are 18, 30, 17, 22, 10, 14, 20. Give the minimum, lower quartile, median, upper quartile and maximum in order. Exclude the median from the halves.",
  five,start(3,1,0),[10,14,18,22,30],"Put the seven entries in increasing order.",
  "The ordered list is 10, 14, 17, 18, 20, 22, 30. The fourth value is the median, 18.",
  "The half medians are 14 and 22. Include both extremes to obtain 10, 14, 18, 22, 30.","ordered");
ask("Midpoints of pairs","The ordered readings are 6, 12, 13, 15, 20, 21, 23, 29. Give the left edge of the box, the median line and the right edge in order.",
  five,start(2,2,0),[12.5,17.5,22],"Average a middle pair for the full set and for each half.",
  "In the lower half the two middle readings are 12 and 13, so ~Q_1=12.5~. The overall middle pair is 15 and 20, giving 17.5.",
  "In the upper half the middle readings are 21 and 23, giving ~Q_3=22~. The three plotting values are 12.5, 17.5, 22.","ordered");
ask("Whisker lengths","A full box plot has five-number summary 5, 13, 16, 19, 32. Give the lengths of the lower and upper whiskers in that order.",
  rule,start(32,2,0),[8,13],"Each whisker runs from a box edge to an extreme.",
  "The lower whisker has length ~13-5=8~.",
  "The upper whisker has length ~32-19=13~. These are lengths along the measurement axis.","ordered");
ask("Box width and full range","A sample has ordered values 10, 14, 14, 16, 18, 18, 20, 24, 38. Exclude the central entry when taking quartiles. Give the IQR and the range in order.",
  five,start(5,3,0),[8,28],"Keep both 14s and both 18s in the ordered list.",
  "The central entry is the fifth. The first four give ~Q_1=(14+14)/2=14~ and the last four give ~Q_3=(20+24)/2=22~.",
  "The IQR is ~22-14=8~. The range is ~38-10=28~.","ordered");
ask("Read the scale before drawing","A horizontal axis starts at 5 seconds. Each centimetre represents 4 seconds. The quartiles are 13 s and 27 s. Give the two box-edge positions in centimetres measured from the start, left first.",
  five,start(2,3,1),[2,5.5],"Remove the starting value before dividing by the scale.",
  "The first quartile is 8 seconds above the start. Its position is ~8/4=2~ cm.",
  "The upper quartile is 22 seconds above the start, at ~22/4=5.5~ cm.","ordered");

section("Test strict outlier fences",undefined,10,[6,7,8,10],
  "For this rule, first calculate ~I=Q_3-Q_1~. The lower fence is ~Q_1-1.5I~ and the upper fence is ~Q_3+1.5I~. A value strictly below or strictly above the fences is flagged. A value exactly on a fence stays inside. A flag gives a reason to investigate the observation.",
  ["A reading on the limit","For ~Q_1=21~ and ~Q_3=31~, the IQR is 10. Subtract 15 from 21 and add 15 to 31 to get fences 6 and 46. A reading of 46 lies on a fence. A reading of 46.1 is beyond it."]);
ask("Both fences","In a set of reaction times, ~Q_1=14~ seconds and ~Q_3=22~ seconds. Calculate the lower and upper fences in seconds in that order.",
  probe,start(34,1,0),[2,34],"Use one and a half times the full width of the box.",
  "The IQR is ~22-14=8~ s. Multiplying by 1.5 gives 12 s.",
  "Subtract from the lower quartile and add to the upper. The fences are ~14-12=2~ s and ~22+12=34~ s.","ordered");
ask("Test equality on both sides","Given fixed quartiles 16 and 20, select all the readings that are outliers under the 1.5 IQR rule.",
  probe,start(26,3,0),"9|27","Find the fences before comparing each reading.",
  "The IQR is 4. The fences are ~16-6=10~ and ~20+6=26~.",
  "Only 9 and 27 are strictly outside. Values 10 and 26 lie exactly on the fences.",
  ["9","10","26","27"]);
ask("First whole-number alert","A machine has fixed quartiles 13 and 19 seconds. What is the smallest whole number of seconds classified as an upper outlier?",
  probe,start(29,2,0),29,"An upper outlier must be strictly greater than the upper fence.",
  "The IQR is 6, giving upper fence ~19+1.5(6)=28~ s.",
  "Exactly 28 is permitted. The first whole number beyond 28 is 29.");
ask("Allow a negative fence","The lower and upper quartiles of a non-negative variable are 3 and 9. Give the two mathematical fences in order, even if a fence is outside the possible data range.",
  probe,start(0,2,0),[-6,18],"Keep the calculated boundary when testing the rule.",
  "The IQR is 6 and the offset is 9. The lower fence is ~3-9=-6~.",
  "The upper fence is ~9+9=18~. A negative lower fence means no non-negative value can fall below it.","ordered");
ask("Recover a missing quartile","The lower quartile is 12 and the upper fence under the 1.5 IQR rule is 32. Find the upper quartile.",
  probe,start(32,1,0),20,"Let d be the IQR. The upper quartile is 12 plus d.",
  "The upper fence is ~12+d+1.5d=12+2.5d~. Equating it to 32 gives ~2.5d=20~.",
  "Hence ~d=8~ and ~Q_3=12+8=20~. Check ~20+1.5(8)=32~.");

section("State which whiskers you mean",undefined,10,[11,12,14],
  "Full whiskers extend to the sample extremes, even if a fence test flags an observation. In a modified plot here, whiskers end at the most extreme observed values still inside or on the fences. Plot the remaining observations separately. Never invent a data value at a fence.",
  ["Two valid drawings","For the list 3, 12, 14, 15, 17, 18, 32, the quartiles are 12 and 18. The fences are 3 and 27. Full whiskers end at 3 and 32. Modified whiskers end at 3 and 18, with 32 shown as a point. A whisker can have length zero."]);
ask("Keep the largest value","The times 5, 13, 15, 16, 18, 19, 32 have fences 4 and 28. A full box-and-whisker plot is requested. Give the two whisker endpoints in order.",
  rule,start(32,2,0),[5,32],"Use the stated full convention.",
  "The sample minimum is 5 and the maximum is 32. The value 32 exceeds the upper fence.",
  "The full convention retains both extremes as endpoints. Use 5 and 32.","ordered");
ask("Now use a modified plot","For 5, 13, 15, 16, 18, 19, 32 and fences 4 and 28, give the lower and upper modified whisker endpoints and then the separate point.",
  rule,start(32,2,1),[5,19,32],"Search for actual observations within the limits.",
  "The smallest inlier is 5. The greatest observation no higher than 28 is 19.",
  "The modified whiskers end at 5 and 19. Plot 32 separately. There is no observation at 28.","ordered");
ask("Two separate points","A sample is 8, 16, 17, 18, 19, 20, 31. Use half medians excluding 18 and modified whiskers. Give the two outlying values in increasing order.",
  rule,start(31,3,1),[8,31],"Calculate the IQR from the middle values of the halves.",
  "The quartiles are 16 and 20. The fences are 10 and 26.",
  "Only 8 and 31 are strictly outside. The modified whiskers end at 16 and 20.","ordered");
ask("A whisker on a fence","Seven observations are 10, 14, 17, 18, 20, 22, 34. Use modified whiskers with fences 2 and 34. Give the upper whisker endpoint and the number of separate points in that order.",
  rule,start(34,1,1),[34,0],"Equality counts as an inlier.",
  "The value 34 equals the upper fence. The minimum 10 is also inside the permitted interval.",
  "Every observation stays within the limits. The upper endpoint is 34 and there are zero separate points.","ordered");
ask("Change only the high extreme","In the sample 10, 14, 17, 18, 20, 22, 34 the last reading increases to 36. Use modified whiskers. The fences remain 2 and 34. By how many units does the upper whisker endpoint move to the left?",
  rule,start(36,1,1),12,"The new maximum lies beyond the upper fence.",
  "Initially the endpoint is 34 since equality is allowed. The new 36 is a separate point.",
  "The greatest remaining inlier is 22. The endpoint moves left by ~34-22=12~ units.");

section("Compare two groups on the same scale",undefined,10,[16,17,19],
  "A comparison needs both groups, a named statistic and the meaning of the result. Use the median for typical time and the IQR for consistency in the middle half. The full range can give a different comparison because it depends on the extremes.",
  ["Workshop output","Line A has median output 72 units per hour and IQR 14. Line B has median 68 and IQR 6. A has a higher typical output by 4 units per hour. B has an IQR smaller by 8 units per hour, so its central output is more consistent."]);
ask("A typical saving","The five times shown by full box plots are 10, 14, 18, 22, 30 for A and 5, 13, 16, 19, 32 for B, in seconds. How much lower is B's median, in seconds?",
  compare,start(0,1,0),2,"Use the middle entry in each summary.",
  "A has median 18 s. B has median 16 s.",
  "Subtract to find ~18-16=2~ s. This compares typical times without claiming every B time is lower.");
ask("Which middle half is tighter?","Group A has quartiles 14 and 22 seconds. B has quartiles 13 and 19 seconds. Give the IQR of A and then the IQR of B, in seconds.",
  compare,start(0,1,1),[8,6],"Subtract the two box edges separately for each sample.",
  "The IQR for A is ~22-14=8~ s. For B it is ~19-13=6~ s.",
  "B has a smaller spread in the middle half by 2 s. Report 8 and 6.","ordered");
ask("A different verdict from range","Two delivery routes have full summaries A 10, 14, 18, 22, 30 and B 5, 13, 16, 19, 32 in minutes. Select every correct statement.",
  compare,start(0,1,2),"A has the smaller range.|B has the smaller IQR.","Use the outer pair for range and the box edges for IQR.",
  "A's range is 20 and B's is 27 minutes. A therefore has the smaller overall range.",
  "A's IQR is 8 and B's is 6 minutes. B has the smaller IQR, so the two measures give different rankings.",
  ["A has the smaller range.","B has the smaller IQR.","B has the smaller range.","Both medians are equal."]);
ask("Match the medians","A has median 18 s. B has five-number summary 5, 13, 16, 19, 32 s. Add the same amount to each B time to match A's median. Give the amount added and then the new B IQR in seconds.",
  compare,start(2,1,1),[2,6],"Shift each quartile and the median by the same amount.",
  "B needs ~18-16=2~ s added. The quartiles become 15 and 21.",
  "The IQR is ~21-15=6~ s. The common shift leaves a difference unchanged.","ordered");
ask("Different units on the axes","A machine has median 0.8 minutes and IQR 0.25 minutes. A second has median 52 seconds and IQR 12 seconds. Give the first machine's median and IQR in seconds, in that order.",
  compare,start(4,3,1),[48,15],"Convert both location and spread using the same positive factor.",
  "The median converts to ~0.8(60)=48~ s and the IQR to ~0.25(60)=15~ s.",
  "The first machine has a lower typical time by 4 s and a larger middle spread by 3 s. Its values are 48 and 15.","ordered");

section("Decide what the box leaves unknown",undefined,12,[21,22,24,26],
  "Several samples can give the same five numbers. A box alone usually cannot tell us the mean, exact sample size or every observation. To test a claim, keep the five landmarks fixed and move an unreported observation. A distributional model needs its own justification.",
  ["Hide a change","Compare 2, 5, 6, 9, 10, 14, 16 with 2, 5, 8, 9, 10, 14, 16. Both summaries are 2, 5, 9, 14, 16. The second total is 2 greater. Its mean is larger by ~2/7~ despite identical boxes."]);
ask("Move a hidden observation","A sample is 6, 10, 11, 16, 17, 22, 32. Change 11 to 15. By how much does the mean increase, as a fraction?",
  hidden,start(5,1,0),"4/7","The count and all five summary values are fixed.",
  "The total increases by ~15-11=4~ while the count stays at 7.",
  "The mean therefore increases by ~4/7~. The changed observation stays between 10 and 16, so the five-number summary stays the same.");
ask("Check the invariants","In the ordered sample 6, 10, 11, 16, 17, 22, 32, replace 17 by 21. Which measures stay unchanged?",
  hidden,start(5,1,1),"Median|IQR|Range","Check the ranks used by each measure.",
  "The second, fourth and sixth observations remain 10, 16, 22. Both extremes stay at 6 and 32.",
  "The median, IQR and range stay fixed. The total increases by 4, so the mean changes.",
  ["Mean","Median","IQR","Range"]);
ask("How far can a hidden value move?","Seven ordered measurements are ~6,10,x,16,17,22,32~. Repeats are allowed. Give the least and greatest possible values of x that preserve this order.",
  hidden,start(6,1,0),[10,16],"The observations immediately beside x give the bounds.",
  "The third entry must be at least the second, 10, and at most the fourth, 16.",
  "Either endpoint is permitted because equal observations are allowed. The bounds are 10 and 16.","ordered");
ask("Can the sample size be read?","A full box plot has minimum 2, quartiles 5 and 13, median 9 and maximum 17. Which information is fixed by this display alone?",
  hidden,start(2,2,0),"The range is 15.|The middle box has width 8.","Look for quantities that are differences of displayed landmarks.",
  "The range is ~17-2=15~. The IQR, shown by the width of the box, is ~13-5=8~.",
  "The display gives neither the number of observations nor their sum. A centred median does not force a particular mean.",
  ["The range is 15.","There are exactly 17 observations.","The mean is 9.","The middle box has width 8."]);
ask("Ties at the median","Five observations are 3, 8, 8, 8, 12. What percentage of these observations lie strictly below their median?",
  hidden,start(6,1,0),20,"Count equal values separately from smaller ones.",
  "The central value is 8. The only observation strictly below it is 3.",
  "One out of five is ~100(1/5)=20\\%~. Several observations can equal the median.");
ask("Check a claim about shape","A box is centred on the median, with equal whisker lengths. Which conclusion is justified from these features alone?",
  hidden,start(4,3,0),"The displayed landmarks are symmetric.","Decide whether the hidden observations have been specified.",
  "The two halves of the box have equal widths and the whisker lengths match. The five plotted positions are symmetric.",
  "Unreported observations may differ on either side. Symmetry of these landmarks cannot prove that the population is normal or that the sample mean equals its median.",
  ["The population must be normal.","The sample mean must equal the median.","The displayed landmarks are symmetric.","Every raw value has a matching partner."]);
ask("Investigate a flagged reading","A mass above the upper fence is traced to a correctly calibrated instrument. Which action is supported by the fence calculation alone?",
  probe,start(40,2,0),"Check the context and record the unusual value.","A statistical flag and evidence of a recording error are different.",
  "The fence rule identifies the reading as unusual relative to the middle half.",
  "It does not establish a mistake. Check the context and document the observation before deciding how to analyse it.",
  ["Delete the measurement immediately.","Replace it by the fence.","Check the context and record the unusual value."]);

section("Exit check",undefined,8,[28,29,30],
  "Identify the convention first. Calculate the edges and the fences separately. Compare a typical value and a spread in context, then decide how much can be inferred about the hidden observations.",
  ["Test the endpoint","Suppose ~Q_1=30~ and ~Q_3=38~. The upper fence is ~38+1.5(8)=50~. If the two greatest readings are 48 and 53, a modified whisker reaches 48 and 53 is a separate point. A full whisker reaches 53."]);
ask("One data set, two endpoints","The ordered times are 9, 13, 14, 16, 17, 19, 35. Exclude the middle value when taking half medians. Give the upper fence, the full upper whisker endpoint and the modified upper whisker endpoint, in order.",
  rule,start(35,2,1),[28,35,19],"Read the upper quartile and use the IQR to test the maximum.",
  "The quartiles are 13 and 19. The IQR is 6, so the upper fence is ~19+9=28~.",
  "The full whisker reaches 35. For a modified plot, 35 is marked separately and the greatest inlier is 19.","ordered");
ask("Compare two summaries","In seconds, A has full summary 7, 12, 16, 23, 34 and B has 8, 15, 19, 22, 40. Give the excess of B's median over A's, then the excess of A's IQR over B's.",
  compare,start(3,1,1),[3,4],"The requested subtraction order changes between the two comparisons.",
  "B has a higher median by ~19-16=3~ s. The IQRs are ~23-12=11~ s and ~22-15=7~ s.",
  "A has the larger IQR by ~11-7=4~ s. A is typically quicker and B has less middle spread.","ordered");
ask("A mean gives new information","The ordered times ~6,10,x,16,17,22,32~ have mean 17 seconds. Find x and then the IQR, excluding the overall median from both halves.",
  hidden,start(6,1,0),[16,12],"Use the total for x. Check its position before taking the quartiles.",
  "The required total is ~7(17)=119~. The known terms sum to 103, so ~x=16~. Equality with the next observation is allowed.",
  "The quartiles are 10 and 22. The IQR is ~22-10=12~ seconds.","ordered");

export const s1BoxPlotsDeck=assemble(advancedLessons.find(l=>l.id==="s1BoxPlots")!,groups,cards,{model:rule,seed:start(34,1,0)},{
  hook:"Two displays have identical boxes and whiskers. Can their means differ? Move a hidden observation to decide.",
  objective:"Draw and interpret box plots, test strict outlier fences and choose defensible comparisons between groups.",
  success:"I can justify the whisker endpoints, compare medians and middle spread and give a counterexample to an unsupported claim.",
  codes:"9709 S1 · 5.1 Representation of data · Box plots",
  homework:"For the ordered times 6, 15, 18, 20, 22, 23, 39 minutes, calculate the five-number summary and both fences. Draw full and modified plots on a shared scale. Change only the third observation to increase the mean by ~2/7~ minute while leaving both plots fixed.",
  examples,notes:[
    ["Five numbers","Mark the two extremes, the two quartiles and the median on one linear axis."],
    ["Quartiles","Use medians of the halves and exclude a lone middle observation in this lesson."],
    ["Fences","Flag values strictly below ~Q_1-1.5I~ or above ~Q_3+1.5I~, with ~I=Q_3-Q_1~."],
    ["Whiskers","Full whiskers reach the extremes. Modified whiskers reach the furthest inliers. Mark outliers separately."],
    ["Interpretation","Compare median and IQR in context. Hidden observations can change the mean without changing the plot."]
  ]
});
