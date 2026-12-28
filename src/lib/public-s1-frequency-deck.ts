import {advancedLessons} from "./public-advanced-lessons";
import type {S1FrequencyModel} from "./public-s1-frequency-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1FrequencyModel>();
const products="s1RowProducts",ranks="s1RankBlocks",midpoint="s1MidpointTotals",unknown="s1UnknownCount",median="s1MedianClass";
const start=(...v:number[])=>[...v,0];


section("Expand the rows mentally",undefined,9,[1,2,4],
  "A row with value x and frequency f represents f copies of x. It contributes f to the count and fx to the sum. For an exact frequency table, ~\\bar x=\\sum fx/\\sum f~. The number of rows is rarely the number of observations.",
  ["Spare parts","Four repairs need one part each, three need two and one needs five. There are ~4+3+1=8~ repairs using ~4(1)+3(2)+1(5)=15~ parts. The mean is ~15/8~ parts per repair."]);
ask("Count every ticket","A counter logs values 1, 3, 5, 7 with frequencies 2, 4, 5, 1 respectively. Give the number of observations and the sum of their values in order.",
  products,start(5,1,3),[12,46],"Add the frequencies, then add the row products.",
  "There are ~2+4+5+1=12~ observations.",
  "The sum is ~2(1)+4(3)+5(5)+1(7)=46~. A value of 5 contributes 25 through five separate observations.","ordered");
ask("A row with value zero","The values 0, 2, 5, 6 occur 3, 2, 4, 3 times respectively. Find the exact mean as a fraction.",
  products,start(3,2,1),"7/2","The zero row still contributes three observations.",
  "The count is ~3+2+4+3=12~. The sum is ~0+4+20+18=42~.",
  "Divide by 12. The mean is ~42/12=7/2~.");
ask("Check an unweighted shortcut","A learner averages the row labels 2, 4, 6, 10 and reports 5.5. The frequencies are 4, 3, 2, 1. Find the correct mean.",
  products,start(4,3,1),4.2,"Weight 2 four times and 10 once.",
  "The total is ~4(2)+3(4)+2(6)+10=42~. There are 10 observations.",
  "The mean is ~42/10=4.2~. The shortcut gives equal weight to unequal groups.");
ask("A square-sum column","The values 2, 3 and 6 have frequencies 4, 2 and 1. Find ~\\sum fx^2~.",
  products,start(4,3,1),70,"Square each value first, keeping its frequency unchanged.",
  "The contributions are ~4(2^2)=16~, ~2(3^2)=18~ and ~1(6^2)=36~.",
  "Their sum is 70. Squaring the row products would also square the frequencies.");
ask("Reassign two records","In a table of 20 observations, two entries at value 3 are moved to value 8. What is the increase in the mean?",
  products,start(2,1,2),.5,"The count stays fixed while the sum changes.",
  "Each reassignment adds ~8-3=5~ to the sum. The total increase is 10.",
  "Divide by the unchanged count 20 to get an increase of 0.5.");

section("Read the middle positions",undefined,10,[6,7,8,10],
  "Order the rows by value. A row whose previous cumulative count is C and whose frequency is f occupies ranks ~C+1~ through ~C+f~. Locate both central ranks for an even sample. If they lie in different rows, average the two observed values.",
  ["A median between rows","Scores 1, 4 and 8 have frequencies 3, 2 and 5. Their running totals are 3, 5 and 10. Ranks 5 and 6 contain 4 and 8. The median is 6 even though nobody scored 6."]);
ask("Read an occupied block","The values 1, 3, 5 and 7 have frequencies 2, 4, 5 and 1. Give the first and last ranks occupied by value 5, counting from one.",
  ranks,start(5,1,3),[7,11],"Count how many observations precede the fives.",
  "There are ~2+4=6~ earlier observations. The first 5 occupies rank 7.",
  "Five copies take the running total to ~6+5=11~. The last rank is 11.","ordered");
ask("A central pair crosses rows","For values 1, 3, 5 and 7 with respective frequencies 2, 4, 5 and 1, find the median.",
  ranks,start(4,1,2),4,"The cumulative total at 3 is exactly half the sample size.",
  "There are 12 readings. Rank 6 is the last 3 and rank 7 is the first 5.",
  "Their mean is ~(3+5)/2=4~. The median is between two row labels.");
ask("Two ranks in one row","A table has values 0, 2, 5, 6 and frequencies 3, 2, 4, 3. Give the median and then the mode.",
  ranks,start(4,2,3),[5,5],"Use running totals for the median and individual frequencies for the mode.",
  "The running totals are 3, 5, 9, 12. Ranks 6 and 7 both contain 5, so the median is 5.",
  "The highest individual frequency is 4. It belongs to value 5, hence the mode is also 5.","ordered");
ask("An empty category","Values 2, 4, 6, 10 have frequencies 4, 0, 2, 1. Find the median.",
  ranks,start(0,3,2),2,"The empty row adds no positions.",
  "The count is 7, so the median is the fourth observation.",
  "The first row occupies ranks 1 through 4. The median is 2.");
ask("A quartile from ranks","The values 1, 3, 5, 7 have frequencies 2, 4, 5, 1. Use medians of the lower and upper halves. Give both quartiles in order.",
  ranks,start(2,1,1),[3,5],"Each half has six observations.",
  "The lower half uses the third and fourth observations, both 3.",
  "The upper half uses overall ranks 9 and 10, both 5. Therefore ~Q_1=3~ and ~Q_3=5~.","ordered");

section("Estimate moments from classes",undefined,11,[11,12,14,15],
  "For an interval use midpoint ~m=(L+U)/2~ as a representative value. Build columns fm and ~fm^2~. The estimated mean is ~\\sum fm/N~ and the estimated descriptive variance is ~\\sum fm^2/N-\\bar x^2~. Unknown positions inside each class make these estimates of the original data.",
  ["Equal widths, unequal weights","Classes from 0 to under 6 and 6 to under 12 have frequencies 3 and 7. The midpoints are 3 and 9. Their weighted mean is 7.2. The mean square is ~(3(9)+7(81))/10=59.4~, giving estimated variance ~59.4-7.2^2=7.56~."]);
ask("Use a wide class","For ~16\\le t<24~ with two observations, give the midpoint and then the contribution to ~\\sum fm~.",
  midpoint,start(5,1,0),[20,40],"A midpoint is halfway between the class boundaries.",
  "The midpoint is ~(16+24)/2=20~.",
  "For two observations, the model assigns a total of ~2(20)=40~.","ordered");
ask("Calculate a grouped mean","Intervals with boundaries 0, 4, 10, 16, 24 s have frequencies 4, 8, 6, 2. Estimate the mean time in seconds.",
  midpoint,start(5,1,0),9.1,"Use the actual midpoint of each interval.",
  "The midpoints are 2, 7, 13, 20. The estimated total is ~8+56+78+40=182~ s.",
  "The count is 20. The estimated mean is ~182/20=9.1~ s.");
ask("Form the second moment","Classes with midpoints 3, 9, 15, 21 have frequencies 2, 5, 9, 4. Find the midpoint estimate of the square sum.",
  midpoint,start(5,2,1),4212,"Compute ~fm^2~ for each of the four rows.",
  "The first two contributions are ~2(9)=18~ and ~5(81)=405~. The other two are ~9(225)=2025~ and ~4(441)=1764~.",
  "The four contributions give ~18+405+2025+1764=4212~.");
ask("Estimate the variance","A grouped sample has size 20, midpoint sum 182 and midpoint square sum 2222. Find the estimated descriptive variance.",
  midpoint,start(5,1,1),28.29,"Keep the exact midpoint mean when squaring.",
  "The estimated mean is ~182/20=9.1~. The estimated mean square is ~2222/20=111.1~.",
  "Subtract ~9.1^2=82.81~ to get ~111.1-82.81=28.29~.");
ask("Detect lost detail","Every observation shifts within its own interval. The boundaries and frequencies stay fixed. Select every quantity that must stay unchanged.",
  midpoint,start(8,2,0),"Midpoint mean|Midpoint variance|Total frequency","Which quantities depend only on the grouped table?",
  "The count, midpoints and frequencies are identical. Both weighted midpoint sums therefore stay fixed.",
  "The estimated mean and variance and the total frequency stay fixed. The original mean can change because the raw values moved.",
  ["Midpoint mean","Exact raw mean","Midpoint variance","Total frequency"]);

section("Find a missing frequency",undefined,10,[16,17,19],
  "An unknown frequency k changes the count and usually changes the total. Write both expressions explicitly. Use the equation ~\\sum fx=\\bar x\\sum f~ and check that the result is a non-negative integer, with a positive overall count.",
  ["An unknown number of fours","Scores 1, 4, 7 occur 2, k, 5 times and the mean is 5. The sum is ~37+4k~ and the count is ~7+k~. Solve ~37+4k=5(7+k)~ to get ~k=2~. The mean is then ~45/9=5~."]);
ask("Restore the third frequency","Values 1, 3, 5, 7 have frequencies 2, 4, k, 1 and mean 4. Find k.",
  unknown,start(7,1,4),7,"The five-point row adds 5k to the total and k to the count.",
  "The known sum is ~2+12+7=21~. The count is ~7+k~, so ~21+5k=4(7+k)~.",
  "Subtract ~4k+21~ to obtain ~k=7~. Check ~56/14=4~.");
ask("Find the count at zero","Values 0, 4 and 7 have frequencies k, 3 and 2. The mean is 2.6. Find k.",
  unknown,start(4,2,3),5,"The zero row changes only the denominator.",
  "The total is ~3(4)+2(7)=26~. The count must be ~26/2.6=10~.",
  "Five observations already have nonzero values. The remaining ~10-5=5~ observations have value zero.");
ask("Reject a fractional frequency","Values 2, 5, 8 have frequencies 3, k, 2. The mean is claimed to be exactly 4.6. Which conclusion is correct?",
  unknown,start(3,2,4),"No integer frequency works.","Solve the exact equation before considering any rounding.",
  "The equation is ~22+5k=4.6(5+k)~. Rearranging gives ~0.4k=1~.",
  "The implied frequency is 2.5. Counts must be integers. Neither rounding choice meets the exact condition.",
  ["Use 2.","Use 3.","No integer frequency works."]);
ask("A target already met","The mean of 12 numbers is 6. Add k further copies of 6. For which non-negative integer values of k is the new mean exactly 6?",
  unknown,start(6,3,6),"Every non-negative integer","Write the new total as a multiple of the new count.",
  "The original total is 72. The new mean is ~(72+6k)/(12+k)~.",
  "The numerator factors as ~6(12+k)~. The denominator is positive, so all non-negative integers work.",
  ["Only zero","Only six","Every non-negative integer","No valid value"]);
ask("Use total and mean together","Values 2, 5, 8 occur a, 4, b times. There are 12 observations with mean 5.5. Find a and then b.",
  unknown,start(5,2,4),[3,5],"Use one equation for the count and one for the sum.",
  "The count gives ~a+b=8~. The total gives ~2a+20+8b=66~.",
  "Replace a by ~8-b~. Then ~36+6b=66~, so ~b=5~ and ~a=3~. Both are valid.","ordered");

section("Interpolate a grouped median",undefined,12,[21,22,24,26],
  "Use a cumulative count of ~N/2~ for the grouped median. Let L and w be the lower boundary and width of its class. If C is the previous cumulative count and f is the class frequency, the estimated median is ~L+w(N/2-C)/f~. This straight-line model assumes uniform spread inside the class.",
  ["One third of a class","Among 60 waits, 24 fall below 10 minutes and 18 occupy the class from 10 to under 16. Level 30 is six above 24. Move ~6/18~ of the six-minute width to get an estimated median of 12 minutes."]);
ask("Locate the median class","Time boundaries are 0, 4, 10, 16, 24 s. Frequencies are 4, 8, 6, 2. Give the lower and upper boundaries of the median class in order.",
  median,start(8,1,2),[4,10],"Identify which class contains cumulative level 10.",
  "The running counts are 4, 12, 18, 20. The halfway level is ~20/2=10~.",
  "The second class contains that level. It starts at 4 s and ends at 10 s.","ordered");
ask("Interpolate in that class","A sample of 20 times has 4 below 4 s and 8 in the class from 4 to under 10 s. Using uniform interpolation, estimate the median time in seconds.",
  median,start(8,1,2),8.5,"Measure the rise from the preceding cumulative frequency.",
  "The target is 10, a rise of 6 from 4. The fraction across the class is ~6/8~.",
  "The width is 6 s. The estimated median is ~4+6(6/8)=8.5~ s.");
ask("Use true boundaries","Lengths are rounded to the nearest centimetre. Of 50 lengths, 15 are recorded below 20 cm and 16 are recorded as 20 through 27 cm. Estimate the median in centimetres by uniform interpolation.",
  median,start(9,2,3),24.5,"Move half a centimetre beyond the extreme recorded values.",
  "The continuous boundaries are 19.5 and 27.5, giving width 8. The target level is 25.",
  "Use ~19.5+8(25-15)/16=24.5~ cm.");
ask("A shared boundary","In 40 times the cumulative count reaches 20 at the upper boundary 12 s. The classes immediately before and after this boundary both have positive frequency. Under linear interpolation, find the median in seconds.",
  median,start(11,2,2),12,"The halfway level is reached exactly at a boundary.",
  "The target count is ~40/2=20~. The straight segments meet at the point ~(12,20)~.",
  "Either the end of the preceding class or the start of the next gives the same median, 12 s.");
ask("Keep a half observation in the model","There are 35 readings. The median class starts at 6 with width 10, previous cumulative count 10 and frequency 15. Estimate the median by linear interpolation.",
  median,start(8,2,3),11,"Use the exact cumulative level 17.5.",
  "The fraction across the class is ~(17.5-10)/15=0.5~.",
  "The model gives ~6+10(0.5)=11~. This is a grouped estimate, so do not round the target rank first.");
ask("Recover the median-class frequency","For 60 times, 18 lie below 8 seconds. The next class extends from 8 to under 20 seconds. Uniform interpolation gives a median of 16 seconds. Find the frequency of this class.",
  median,start(12,1,2),18,"The median lies two thirds of the way through the class.",
  "The cumulative rise from 18 to 30 is 12. It represents ~(16-8)/(20-8)=2/3~ of the class.",
  "Solve ~(2/3)f=12~ to get ~f=18~. The count at 20 s is 36, as required.");
ask("Choose a justified statement","A grouped table gives an interpolated median of 14.2. Which conclusion is justified without seeing the original measurements?",
  median,start(8,2,2),"The estimate depends on the within-class model.","Ask which information the table preserves.",
  "The class totals locate a cumulative interval. A straight line is a choice about how values occupy it.",
  "Different positions within the same class may yield different actual medians. The interpolated value is a model estimate.",
  ["An observation must equal 14.2.","The exact median must be 14.2.","The estimate depends on the within-class model."]);

section("Exit check",undefined,8,[28,29,30],
  "Decide whether rows describe individual values or intervals. For exact rows use ordered ranks. For intervals state the assumptions behind midpoint estimates and interpolation. Substitute a recovered frequency in both totals.",
  ["Same mean, different calculation","Five readings at 3 and five at 9 give exact mean 6. Five readings from 0 to under 6 and five from 6 to under 12 give the same midpoint mean, but the exact original mean is unknown."]);
ask("Three exact summaries","Values 1, 4, 7, 10 occur 2, 3, 4, 1 times. Find the exact mean, median and mode in that order.",
  ranks,start(4,1,3),[5.2,5.5,7],"Use row products, cumulative ranks and the largest frequency separately.",
  "The total is ~2+12+28+10=52~ across 10 observations, giving mean 5.2.",
  "The middle pair is 4 and 7, giving median 5.5. The largest frequency is 4, belonging to value 7.","ordered");
ask("Missing row and a median","The values 1, 4, 7, 10 occur 1, 3, k, 1 times. Their mean is 6. Find k and then the median.",
  unknown,start(7,1,4),[7,7],"Recover the new sample size before using any ranks.",
  "Solve ~23+7k=6(5+k)~ to get ~k=7~ and count 12.",
  "The cumulative totals are 1, 4, 11, 12. Both ranks 6 and 7 contain 7. The median is 7.","ordered");
ask("Two estimates, one distribution","Intervals with boundaries 0, 2, 8, 16, 24 s have frequencies 6, 9, 3, 2. Give the midpoint mean and the linearly interpolated median in seconds, in order. Use exact fractions where needed.",
  median,start(9,3,2),[6.35,"14/3"],"Calculate the midpoint total and then locate cumulative level 10.",
  "Midpoints 1, 5, 12, 20 give total ~6+45+36+40=127~. The estimated mean is ~127/20=6.35~ s.",
  "Assuming uniform spread, the median lies ~4/9~ of the way across the second class. It is ~2+6(4/9)=14/3~ s.","ordered");

export const s1FrequencyDeck=assemble(advancedLessons.find(l=>l.id==="s1Frequency")!,groups,cards,{model:ranks,seed:start(4,1,2)},{
  hook:"Can a median fall between two rows? A table of individual values and a table of intervals need different readings.",
  objective:"Use weighted row totals and ordered ranks, restore a missing frequency and estimate grouped moments and medians.",
  success:"I can justify which results are exact, explain my interpolation and reject an impossible frequency.",
  codes:"9709 S1 · 5.1 Representation of data · Frequency tables",
  homework:"For values 1, 4 and 9 with frequencies 4, k and 2 the mean is 3.8. Find k and the exact median. For a different sample with boundaries 0, 4, 10, 16 and frequencies 4, 8, 4, estimate the mean and median, stating the assumptions.",
  examples,notes:[
    ["Frequency","Each row contributes f observations and total fx. Weight the square by f only once."],
    ["Median","Use cumulative positions. For an even count look up both middle readings."],
    ["Grouped mean","Replace the unknown observations by class midpoints for an estimate."],
    ["Missing row","Include the unknown count in the numerator and denominator, then check integrality."],
    ["Grouped median","Interpolate from the previous cumulative total to level ~N/2~ using the true class boundaries."]
  ]
});
