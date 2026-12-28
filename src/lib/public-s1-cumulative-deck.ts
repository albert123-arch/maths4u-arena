import {advancedLessons} from "./public-advanced-lessons";
import type {S1CumulativeModel} from "./public-s1-cumulative-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1CumulativeModel>();
const build="s1RunningCount",forward="s1CountAt",inverse="s1QuantileAt",interval="s1TwoCuts",quartiles="s1QuartileLevels";
const start=(...v:number[])=>[...v,0];


section("Plot the running total",undefined,9,[1,2,4],
  "For classes that include their lower boundary and exclude their upper boundary, let ~C(x)~ count observations strictly below x. Start with zero at the first lower boundary. Add each class frequency to the running total and plot it at the upper boundary. A flat segment means no extra observations.",
  ["Three bands of waiting times","The boundaries are 2, 6, 9 and 15 minutes. Frequencies 5, 11, 8 give running totals 5, 16 and 24. Plot ~(2,0),(6,5),(9,16),(15,24)~. Check that the last height equals the sample size 24."]);
ask("Begin the graph","Grouped journey times start at 3 minutes. The first class is ~3\\le t<8~ with frequency 14. Give the coordinates of the starting point, horizontal first.",
  build,start(0,1,24),[3,0],"How many times fall below the first lower boundary?",
  "The smallest possible time in the grouped sample is 3 minutes. No observation lies below 3.",
  "Start at ~(3,0)~. The first completed class will instead give the point ~(8,14)~.","ordered");
ask("Plot at the upper boundary","The time boundaries are 0, 4, 10, 16, 24 s. Class frequencies are 8, 24, 24, 24. Give the point for the end of the second class, horizontal coordinate first.",
  build,start(2,1,24),[10,32],"Use the upper boundary and add the first two frequencies.",
  "The second class ends at 10 s. The first class contributes 8 observations and the second contributes 24.",
  "The running total is ~8+24=32~. Plot ~(10,32)~.","ordered");
ask("Recover two class frequencies","For boundaries 0, 4, 10, 16, 24 the cumulative counts are 0, 12, 24, 48, 60. Give the frequencies of the third and fourth classes in that order.",
  build,start(4,2,12),[24,12],"Subtract consecutive cumulative heights.",
  "The third class adds ~C(16)-C(10)=48-24=24~.",
  "The fourth adds ~C(24)-C(16)=60-48=12~. The two added counts total 36, as required.","ordered");
ask("Read a plateau","A cumulative graph is horizontal at 19 between boundaries 7 and 13 minutes. Select every consequence.",
  build,start(2,1,0),"There are no times from 7 to under 13.|There are 19 times below 13.","Compare the heights at the two ends.",
  "Both heights are 19. The number in the interval is ~C(13)-C(7)=19-19=0~.",
  "There are 19 times below 13. The final sample size could be larger if further classes follow.",
  ["There are no times from 7 to under 13.","There are 19 times below 13.","The sample size must be 19.","There are 6 times in this interval."]);
ask("Spot the impossible sequence","Which sequence can be a complete list of cumulative counts for 52 observations, including the starting zero?",
  build,start(3,2,4),"0, 7, 23, 23, 52","Check every increase and the final height.",
  "The heights must start at zero, never decrease and finish at 52. Equal heights are permitted.",
  "The sequence 0, 7, 23, 23, 52 has increases of 7, 16, 0 and 29, all non-negative with sum 52.",
  ["0, 7, 24, 21, 52","0, 7, 23, 23, 52","0, 7, 24, 41, 51","0, 7, 24, 53, 52"]);

section("Start with a time and read a count",undefined,10,[6,7,8,10],
  "Start at the given time, move up to the graph and across to the frequency axis. A straight segment assumes an even spread inside the class. Multiply the fraction of the horizontal width used by the class frequency, then add the preceding total. A reading inside the class is an estimate.",
  ["Use the rise","A straight segment runs from ~(5,12)~ to ~(13,32)~. At 7 the horizontal fraction is ~2/8~. The rise is ~32-12=20~, so the estimate is ~12+(2/8)20=17~ observations below 7."]);
ask("Read a halfway time","A cumulative graph has a straight segment from ~(4,8)~ to ~(10,32)~. Estimate the count below 7 seconds.",
  forward,start(7,1,0),20,"Seven lies halfway from 4 to 10.",
  "The segment rises by ~32-8=24~. Half the rise is 12.",
  "Add the previous count 8 to obtain an estimated ~8+12=20~ observations.");
ask("Use an off-centre cut","A straight segment joins ~(10,32)~ and ~(16,56)~. Estimate the count below 12 s.",
  forward,start(12,1,0),40,"Use two of the six seconds of horizontal width.",
  "The horizontal fraction is ~2/6=1/3~. The class contributes a rise of 24.",
  "The estimate is ~32+24/3=40~. The 8 extra observations are only part of the total.");
ask("Estimate a right tail","A sample has 80 times. The straight segment from ~(16,56)~ to ~(24,80)~ models the last class. Estimate how many times are at least 18 seconds.",
  forward,start(18,1,1),18,"Read the cumulative height at 18 and subtract it from 80.",
  "At 18 the estimated count below is ~56+(2/8)(80-56)=62~.",
  "The rest are at least 18 s, giving ~80-62=18~ observations.");
ask("Use the slope","A straight part of a cumulative graph rises from 24 to 48 while time increases from 10 to 16 s. Find the corresponding histogram frequency density per second.",
  forward,start(13,2,0),4,"Relate the rise to the frequency of this class.",
  "The class frequency is ~48-24=24~ and the width is ~16-10=6~ s.",
  "The density equals the slope, ~24/6=4~ per second.");
ask("Estimate a percentage","A cumulative graph for 60 tasks is straight between ~(10,24)~ and ~(16,48)~. Estimate the percentage completed in under 13 minutes.",
  forward,start(13,2,0),60,"Read the count first and then scale to a percentage.",
  "The halfway point has height ~24+(48-24)/2=36~.",
  "The estimated percentage is ~100(36/60)=60\\%~. The height 36 is a count.");

section("Start with a percentile and read a time",undefined,11,[11,12,14,15],
  "For percentile p use the cumulative level ~r=pN/100~. Read across to the graph, then down. If the graph is straight between ~(L,A)~ and ~(U,B)~, the estimated value is ~L+(U-L)(r-A)/(B-A)~. For the highest p percent, start at the complementary lower percentage.",
  ["A shipping target","Among 120 orders, the 85th percentile lies at level ~0.85(120)=102~. On a straight segment from ~(20,90)~ to ~(30,110)~ the estimate is ~20+10(102-90)/20=26~ minutes."]);
ask("Choose the correct level","Which cumulative frequency is used for the 65th percentile of 80 times?",
  inverse,start(13,1,0),52,"Find 65 percent of the number of times.",
  "The cumulative frequency axis counts observations. Use ~65/100=0.65~.",
  "The target level is ~0.65(80)=52~. Read across from 52, then down to the time.");
ask("An inverse straight segment","For 80 readings, the graph is straight from ~(10,32)~ to ~(16,56)~. Estimate the 65th percentile in seconds.",
  inverse,start(13,1,0),15,"Find the fraction of the rise needed to reach level 52.",
  "The target is ~0.65(80)=52~. The vertical fraction is ~(52-32)/(56-32)=20/24~.",
  "Use this fraction of the six-second width. The estimate is ~10+6(20/24)=15~ s.");
ask("A level between whole counts","A sample of 50 times has a straight segment from ~(6,24)~ to ~(10,34)~. Estimate the 55th percentile in seconds.",
  inverse,start(11,2,0),7.4,"Retain the fractional level during interpolation.",
  "The target is ~0.55(50)=27.5~. It lies ~3.5/10~ of the rise above the lower point.",
  "The estimate is ~6+4(3.5/10)=7.4~ s. Rounding 27.5 first would change the estimate.");
ask("The longest fifth","Of 80 waits, the longest 20% are to be investigated. On a straight segment from ~(16,56)~ to ~(24,80)~, estimate the lower cut for this group. Give the answer in seconds as an exact fraction.",
  inverse,start(4,1,1),"56/3","The longest fifth lies above the 80th percentile.",
  "The required level is ~0.8(80)=64~. The rise needed is ~64-56=8~ out of 24.",
  "The cut is ~16+8(8/24)=16+8/3=56/3~ seconds.");
ask("Read backwards to a percentile","The graph for 60 times passes through ~(16,48)~. What percentile level, as a percentage, does this point represent?",
  inverse,start(16,2,0),80,"Compare the cumulative count with the sample size.",
  "Below 16 seconds there are 48 observations out of 60.",
  "The lower percentage is ~100(48/60)=80\\%~. The point lies at the 80th percentile level.");

section("Compare two cumulative heights",undefined,10,[16,17,19],
  "From a to under b, subtract the two cumulative counts ~C(b)-C(a)~. Both must use the same sample. Divide the difference by the final total for a proportion. Keep fractional estimates until the last step.",
  ["A time window","For 70 visits, ~C(8)=15~ and ~C(14)=43~. The number lasting at least 8 but less than 14 minutes is ~43-15=28~. The sample proportion is ~28/70=0.4~."]);
ask("Two exact boundaries","For a sample of times, ~C(4)=8~, ~C(10)=32~ and ~C(16)=56~. Find the number of observations with ~4\\le t<16~ seconds.",
  interval,start(4,1,16),48,"Remove all observations below the starting boundary.",
  "The upper count of 56 includes the 8 observations below 4.",
  "Subtract to get ~56-8=48~. The intermediate cumulative count must not be added.");
ask("Cuts in different classes","A cumulative graph joins ~(4,8),(10,32),(16,56)~ by straight segments. Estimate the number of times from 7 to under 14 s.",
  interval,start(7,1,14),28,"Calculate a height on each segment.",
  "At 7 s, ~C(7)=8+(3/6)24=20~. At 14 s, ~C(14)=32+(4/6)24=48~.",
  "Subtract to obtain ~48-20=28~ times in the interval.");
ask("Outside the time window","Among 90 times, 17 are below 5 s and 68 are below 19 s. Find the number below 5 s or at least 19 s.",
  interval,start(5,3,19),39,"Use the two disjoint tails.",
  "The upper tail contains ~90-68=22~ times. The lower tail contains 17.",
  "Their total is ~17+22=39~. Equivalently, remove the inside count ~68-17=51~ from 90.");
ask("An interval percentage","A sample of 60 times has cumulative heights 12 and 48 at 4 s and 16 s. Find the percentage from 4 to under 16 s.",
  interval,start(4,2,16),60,"The denominator is the entire sample.",
  "Subtract to obtain ~48-12=36~ observations in the time window.",
  "Compute ~100(36/60)=60\\%~. The number 36 is the numerator of the proportion.");
ask("Conditional window","A graph shows 15 of 75 waits below 6 minutes and 51 below 18 minutes. Of the waits at least 6 minutes long, what fraction are shorter than 18 minutes?",
  interval,start(6,2,18),"3/5","First restrict the denominator to the eligible waits.",
  "There are ~75-15=60~ waits at least 6 minutes long. Of these, ~51-15=36~ are below 18.",
  "The fraction within the restricted sample is ~36/60=3/5~.");

section("Find quartiles and compare graphs",undefined,12,[21,22,24,26],
  "On a grouped cumulative graph use the levels ~N/4,N/2,3N/4~ and read the three horizontal coordinates. The interquartile range is a difference of those coordinates in the original units. When totals differ, use each sample's own levels. A smooth graph gives approximate readings. The numerical checks here specify straight lines.",
  ["A sample of 160","The three levels are 40, 80 and 120. If these cross the graph above 9, 13 and 18 minutes, the median is about 13 minutes and the IQR is about ~18-9=9~ minutes. The difference in vertical levels counts observations."]);
ask("Choose three heights","For a grouped sample of 84, give the cumulative levels for the lower quartile, median and upper quartile, in that order.",
  quartiles,start(1,2,0),[21,42,63],"Split the final count into four equal parts.",
  "One quarter is ~84/4=21~. Half the sample is 42.",
  "The three-quarter level is ~3(21)=63~. Read across from 21, 42 and 63.","ordered");
ask("Estimate both quartiles","For 80 times, use straight segments from ~(4,8)~ to ~(10,32)~ and from ~(16,56)~ to ~(24,80)~. Estimate the lower and upper quartiles in seconds, in that order. Give exact values from the model.",
  quartiles,start(3,1,0),[7,"52/3"],"Locate cumulative levels 20 and 60.",
  "For level 20 the rise from 8 is 12 out of 24. The lower quartile is ~4+6(12/24)=7~ s.",
  "For level 60 the rise from 56 is 4 out of 24. The upper quartile is ~16+8(4/24)=52/3~ s.","ordered");
ask("Middle spread as a time","The quartile readings of a grouped time graph are 7 seconds, 12 seconds and ~52/3~ seconds. Give the median and IQR in seconds, in that order.",
  quartiles,start(2,1,0),[12,"31/3"],"Only the outer two readings contribute to the IQR.",
  "The second reading is the median, 12 s.",
  "The width of the middle half is ~52/3-7=(52-21)/3=31/3~ s.","ordered");
ask("An unequal comparison","Group A has 80 waits and group B has 120. At 15 minutes their cumulative heights are 52 and 72. Which group has the larger percentage below 15 minutes, and by how many percentage points?",
  quartiles,start(2,3,0),"A by 5 percentage points","Convert each cumulative count to a percentage of its own total.",
  "For A, ~100(52/80)=65\\%~. For B, ~100(72/120)=60\\%~.",
  "A is higher by 5 percentage points, although B has more waits below the cut.",
  ["A by 5 percentage points","B by 20 percentage points","B by 5 percentage points","Both have the same percentage"]);
ask("Find a missing upper reading","A cumulative graph for 120 times gives ~Q_1=11.5~ s and an IQR of 8.25 s. Give the cumulative level used to find the upper quartile and then its time in seconds.",
  quartiles,start(3,3,4),[90,19.75],"Three quarters gives a count. The spread gives a time difference.",
  "The upper quartile level is ~3(120)/4=90~.",
  "Its time is ~Q_1+\\mathrm{IQR}=11.5+8.25=19.75~ s.","ordered");
ask("Shift frequency to an earlier class","An 80-item cumulative graph originally has ~C(10)=32~ and ~C(16)=56~. Move 8 times from the class 10 to under 16 into the preceding class. Give the new cumulative counts at 10 and 16, then the new median time if the graph rises strictly either side of 10.",
  quartiles,start(2,1,8),[40,56,10],"The move stays entirely below 16.",
  "The new count below 10 is ~32+8=40~. Both classes count towards ~C(16)~, which stays 56.",
  "The median level is ~80/2=40~. The updated graph reaches it at 10 s.","ordered");
ask("Know what a segment assumes","A grouped graph has two known endpoint counts and a straight line joining them. Which statements are justified?",
  quartiles,start(2,2,-4),"The rise equals the class frequency.|The model spreads observations uniformly within the class.","Decide which facts come from the counts and which come from the drawing rule.",
  "The difference between endpoint counts is the class frequency. A constant slope allocates equal frequencies to equal subintervals in the model.",
  "Individual positions inside the class are unknown. A curved interpolation with the same endpoints could give a different median.",
  ["The rise equals the class frequency.","The model spreads observations uniformly within the class.","The exact raw times are known.","Any curve through the endpoints gives the same median."]);

section("Exit check",undefined,8,[28,29,30],
  "Choose your starting axis. For a time, find a frequency. For a percentile, find a frequency level first and then a time. Confirm that the estimate lies on the selected segment and uses the requested units.",
  ["A late cut","For 50 waits the highest 10% start at level 45. If a straight segment runs from ~(12,40)~ to ~(18,50)~, level 45 lies halfway up the rise. The cut is about 15 minutes."]);
ask("Reconstruct the table","A graph goes through ~(0,0),(4,12),(10,24),(16,48),(24,60)~. Give the frequencies of the second and third classes and the percentage at least 16 s, in order.",
  build,start(4,2,12),[12,24,20],"Use differences for classes and a complement for the tail.",
  "The class increases are ~24-12=12~ and ~48-24=24~.",
  "There are ~60-48=12~ observations at least 16 s, giving ~100(12/60)=20\\%~.","ordered");
ask("Invert a service promise","A support team wants a threshold with only the longest 15% of 80 calls above it. The graph is straight from ~(16,56)~ to ~(24,80)~. Estimate the threshold in seconds.",
  inverse,start(3,1,1),20,"Use the 85th percentile level.",
  "The target height is ~0.85(80)=68~. The required rise is 12 out of 24.",
  "Use half the width from 16 to 24. The estimated threshold is 20 seconds.");
ask("Read a time and an interval","For 60 times in seconds the cumulative graph joins ~(4,12),(10,24),(16,48)~ with straight segments. Estimate the median time in seconds and then the proportion from 7 to under 13 s.",
  interval,start(7,2,13),[11.5,"3/10"],"The median needs level 30. Use two forward readings for the interval.",
  "Level 30 is 6 out of 24 above level 24. The median is ~10+6(6/24)=11.5~ s.",
  "The halfway heights are ~C(7)=18~ and ~C(13)=36~. Divide their difference by 60 to get ~18/60=3/10~.","ordered");

export const s1CumulativeDeck=assemble(advancedLessons.find(l=>l.id==="s1Cumulative")!,groups,cards,{model:build,seed:start(2,1,24)},{
  hook:"A service covers 90% of its orders by a deadline. How can the same graph tell you both the deadline and the number still waiting?",
  objective:"Build a cumulative graph, estimate a count or a percentile and compare distributions using quartile readings.",
  success:"I can choose the starting axis, justify the interpolation and distinguish a count, a proportion and a measurement.",
  codes:"9709 S1 · 5.1 Representation of data · Cumulative frequency",
  homework:"For boundaries 0, 5, 15, 20 and frequencies 8, 20, 12, plot the cumulative graph with straight segments. Estimate the median and 80th percentile. Find the proportion from 5 to under 17 units and explain why this last result is an estimate.",
  examples,notes:[
    ["Running totals","Plot zero at the first lower boundary, then add the frequencies at successive upper boundaries."],
    ["Read forwards","From a measurement go up, then across. Subtract from N for a right tail."],
    ["Read backwards","Multiply the chosen lower proportion by N. Move across to the graph, then down to the measurement."],
    ["Interval","Use ~C(b)-C(a)~ for observations from a to under b. Divide by the total to get a sample proportion."],
    ["Middle half","Read the first and third quartile times and subtract them. Interpolation assumes a model inside each class."]
  ]
});
