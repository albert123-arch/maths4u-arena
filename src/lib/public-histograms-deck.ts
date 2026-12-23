import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const hist="statistics-histograms",tables="statistics-frequency-tables",grouped="statistics-grouped-data",
  averages="statistics-averages-and-range",survey="statistics-data-and-tables";

section("Read and audit a distribution",tables,5,[1,3,5],"A frequency counts observations. Read the class limits before adding frequencies. A frequency table for individual values preserves their exact totals.",
  ["Check a total","A workshop records 3, 5 and 2 visitors in three successive time bands. There are ten visitors, and half arrive in the middle band. No exact arrival time can be recovered."]);
ask("How many queued?","A queue survey groups waits into [0, 5), [5, 10), [10, 15) and [15, 20) minutes. The counts are 10, 20, 15 and 5. Each interval includes its left endpoint only. Give the total and then the count below 10 minutes.",
  "hgBars",[1,2,0,0],[50,30],"The time 10 belongs to the third class.",
  "All four counts total 10 + 20 + 15 + 5 = 50.",
  "Only the first two groups are below 10, giving 30.","ordered");
ask("Count the orders","The numbers of add-ons per order are 0, 1, 2, 3 and 4. Their frequencies are 2, 4, 8, 4 and 2. Give the number of orders and the number with at least three add-ons.",
  "frqRows",[2,4,8,4,2,0],[20,6],"Count orders first. An order with no add-ons still counts.",
  "Adding the five frequencies gives 20 orders.",
  "Four orders have three and two have four add-ons. The required count is 6.","ordered");
ask("Sum of products","For 0, 1, 2, 3 and 4 add-ons the counts are 2, 4, 8, 4 and 2. Give the total number of add-ons, then the mean per order.",
  "frqRows",[2,4,8,4,2,0],[40,2],"Multiply each number of add-ons by its frequency.",
  "The products sum to 0 + 4 + 16 + 12 + 8 = 40.",
  "Divide by the 20 orders to obtain a mean of 2.","ordered");
ask("Locate the middle","For scores 0 to 4, in order, frequencies are 2, 4, 8, 4 and 2. Give the median score and the modal score.",
  "frqRows",[2,4,8,4,2,1],[2,2],"Track positions 10 and 11 and look for the largest frequency.",
  "Positions 7 to 14 all have score 2. Both middle scores are 2.",
  "The largest frequency is 8, also at score 2. The median and mode are both 2.","ordered");
ask("Spot the shift","Scores 0 to 4 have frequencies 2, 4, 8, 4 and 2. A score of 4 should have been 1. Give the corrected total of scores and the corrected mean.",
  "frqRows",[2,4,8,4,2,1],[37,1.85],"The number of people is unchanged. Reduce the total by the size of the correction.",
  "The original score sum is 40. Replacing 4 by 1 subtracts 3, leaving 37.",
  "There are still 20 scores, so the mean becomes 37 ÷ 20 = 1.85.","ordered");

section("Extended · equal widths",hist,6,[6,9,11,14],"A histogram has a continuous horizontal scale. Adjacent classes share a boundary. For a frequency density axis, area equals frequency and height equals frequency divided by class width.",
  ["A bar five units wide","If a 5-minute class contains 35 observations, its height is 35 ÷ 5 = 7 observations per minute. If all widths are 5, the heights are proportional to the frequencies."]);
ask("Build the second bar","Queue times from 5 up to 10 minutes have frequency 20. Give the class width and then the frequency density.",
  "hgBuild",[1,2,2,0],[5,4],"Drag bar B until its area represents 20.",
  "The width is 10 − 5 = 5 minutes.",
  "The density is 20 ÷ 5 = 4 per minute.","ordered");
ask("Back from the scale","A queue histogram uses frequency density. A bar runs from 10 to 15 minutes at height 3. Give its width and its frequency.",
  "hgBars",[1,3,0,0],[5,15],"Multiply the horizontal and vertical measurements.",
  "The width is 5 minutes.",
  "The area is 5 × 3 = 15, so there are 15 waits in this interval.","ordered");
ask("Ends of the queue","The intervals 0 to 5 and 15 to 20 minutes have 10 and 5 waits respectively. Give their densities in order.",
  "hgBars",[1,1,0,0],[2,1],"Both classes are five minutes wide.",
  "The first density is 10 ÷ 5 = 2.",
  "The last is 5 ÷ 5 = 1.","ordered");
ask("Read two bars together","Waits in [5, 10) and [10, 15) have densities 4 and 3 per minute. Find the combined frequency and its percentage of the 50 waits.",
  "hgWindow",[1,25,75,0],[35,70],"Use the sum of the two rectangular areas.",
  "The two areas are 5 × 4 = 20 and 5 × 3 = 15, giving 35.",
  "The percentage is 35 ÷ 50 × 100 = 70.","ordered");
ask("Predict a half bar","Twenty waits lie in [5, 10) minutes. Assuming an even spread, estimate how many lie in [5, 7.5) and how many in [7.5, 10).",
  "hgWindow",[1,25,37.5,0],[10,10],"Compare the widths of the two parts.",
  "Each part has width 2.5 minutes, half the class width.",
  "Half of 20 is 10. Both counts are estimates.","ordered");
ask("Use the midpoints","Five-minute groups from 0 to 20 have counts 10, 20, 15 and 5. Estimate the total waiting time in minutes using midpoints and then the mean wait.",
  "hgBars",[1,2,0,1],[450,9],"Use 2.5, 7.5, 12.5 and 17.5 as the representative waits.",
  "The products sum to 25 + 150 + 187.5 + 87.5 = 450 minutes.",
  "The estimate of the mean is 450 ÷ 50 = 9 minutes.","ordered");
ask("Estimate a halfway point","For 50 queue times, 10 are below 5 minutes and 20 more lie in [5, 10). Estimate the median using cumulative count 25 and an even spread. Give the count needed inside this class, then the estimated time in minutes.",
  "hgWindow",[1,0,43.75,0],[15,8.75],"Start with the ten already counted. There are four waits per minute in the next bar.",
  "The next 15 waits are needed. At density 4 that covers 15 ÷ 4 = 3.75 minutes.",
  "The estimate is 5 + 3.75 = 8.75 minutes.","ordered");
ask("Place two boundary values","Groups A, B, C and D are [0, 5), [5, 10), [10, 15) and [15, 20) minutes. Give the group numbers for 5.0 and 14.9, using A = 1 to D = 4.",
  "hgBars",[1,2,0,0],[2,3],"Include the left boundary and exclude the right.",
  "Exactly 5 starts B, the second class.",
  "The reading 14.9 is below 15 and at least 10, so it belongs to C, the third.","ordered");
ask("A claim about queues","The four five-minute groups from 0 to 20 have frequencies 10, 20, 15 and 5. Give the number known to wait at least 10 minutes and the greatest possible number waiting at least 12 minutes.",
  "hgWindow",[1,60,100,0],[20,20],"For a greatest possible count do not assume an even spread.",
  "There are 15 + 5 = 20 waits of at least 10 minutes.",
  "All 15 in [10, 15) could be 12 or more. Together with the last five the maximum is 20.","ordered");

section("Check the table again",averages,2,[15],"A missing frequency can be recovered from the total. A grouped diagram cannot recover individual measurements.",
  ["Subtract the other rows","A table of 24 responses has three rows. If two rows have 5 and 12 responses, the last has 24 − 17 = 7."]);
ask("Final frequency","For scores 0 through 4 the frequencies are 3, 6, an unknown count, 5 and 2. There are 24 scores. Give the missing frequency and then the mode.",
  "frqRows",[3,6,0,5,2,0],[8,2],"Change the count at score 2 until the total reaches 24.",
  "Known counts sum to 16, so the missing count is 8.",
  "This is the largest frequency. Its score is 2, the mode.","ordered");

section("Find boundaries before widths",survey,6,[16,18,21,22],"For rounded measurements the printed labels are not usually the true class boundaries. Go half a rounding step below the first label and half a step above the last. Ties round up here.",
  ["Whole seconds","Times recorded as 20 to 29 seconds inclusive cover ~19.5\\le t<29.5~. The width is 10 seconds. Adjacent classes must meet along the same boundary."]);
ask("Small parcels","Parcel masses are recorded to the nearest gram. Give the lower and upper class boundaries for recorded masses 10 to 14 g inclusive.",
  "hgRound",[10,5,2,0],[9.5,14.5],"Half a one-gram step is 0.5 g.",
  "The first interval starts at 10 − 0.5 = 9.5 g.",
  "The last ends at 14 + 0.5 = 14.5 g, excluded.","ordered");
ask("Parcel midpoint","Recorded masses 15 to 19 g inclusive have true boundaries 14.5 and 19.5 g. Give the class midpoint in grams, then its contribution to the estimated total mass for 15 parcels.",
  "hgBars",[2,2,0,0],[17,255],"Average the two boundaries, then multiply by frequency.",
  "The midpoint is (14.5 + 19.5) ÷ 2 = 17 g.",
  "The estimated mass for this class is 17 × 15 = 255 g.","ordered");
ask("Draw a mass bar","A class of 20 parcels has masses recorded from 20 to 24 g inclusive to the nearest gram. Give the true class width and density per gram.",
  "hgBuild",[2,3,2,0],[5,4],"Place the bar between 19.5 and 24.5.",
  "The width is 24.5 − 19.5 = 5 g.",
  "The density is 20 ÷ 5 = 4 parcels per gram.","ordered");
ask("Estimated delivery mass","Four mass classes have midpoints 12, 17, 22 and 27 g with frequencies 5, 15, 20 and 10. Give the estimated total mass, then mean mass, in grams.",
  "hgBars",[2,4,0,1],[1025,20.5],"Weight each midpoint by its own frequency.",
  "The total is estimated as 60 + 255 + 440 + 270 = 1025 g.",
  "Divide by 50 parcels for an estimated mean of 20.5 g.","ordered");
ask("At least twenty","Masses recorded to the nearest gram lie in groups 10–14, 15–19, 20–24, 25–29 with counts 5, 15, 20 and 10. Give the count recorded at 20 g or higher and its percentage.",
  "hgWindow",[2,50,100,0],[30,60],"This question uses the recorded values.",
  "The final two groups total 20 + 10 = 30 parcels.",
  "The percentage is 30 ÷ 50 × 100 = 60.","ordered");
ask("A misleading axis","A chart for masses rounded to the nearest gram leaves empty gaps between bars labelled 10–14, 15–19 and 20–24. Which changes make a correct continuous histogram? Select all that apply.",
  "hgBars",[2,2,0,0],"Use 14.5 as a shared boundary|Use frequency density for the vertical scale|Draw adjacent bars touching","Account for measurements between consecutive whole numbers.",
  "Measurements rounded to 14 g extend up to 14.5 g. The next interval begins at that boundary.",
  "Use adjoining rectangles on a continuous scale and label the density axis. Real mass is continuous.",
  ["Use 14.5 as a shared boundary","Use frequency density for the vertical scale","Keep a one-gram gap","Draw adjacent bars touching"]);
ask("A finer scale","Lengths are rounded to the nearest 0.1 mm. Give the true boundaries of the class recorded from 8.0 to 8.4 mm inclusive.",
  "hgRound",[8,5,1,0],[7.95,8.45],"A half-step is 0.05 mm.",
  "Subtract 0.05 from 8.0 to obtain 7.95 mm.",
  "Add 0.05 to 8.4 to obtain 8.45 mm, the excluded boundary.","ordered");

section("Regroup without losing calls",grouped,6,[23,24,26,28],"When joining whole classes add the frequencies. Recalculate the width and density. A split inside a class requires additional information or an assumption.",
  ["One wider interval","A width-2 class with 12 calls and a width-4 class with 18 calls merge into width 6 with 30 calls. The new density is 5 calls per unit, not the sum of the old heights."]);
ask("Regroup the morning","Call durations in consecutive three-minute classes from 0 to 12 minutes have counts 9, 18, 15 and 6. Merge the first two and the last two. Give the new frequencies in order.",
  "hgBars",[3,1,0,0],[27,21],"Do not split any bar.",
  "Below 6 minutes the new frequency is 9 + 18 = 27.",
  "From 6 to below 12 minutes it is 15 + 6 = 21. The total stays 48.","ordered");
ask("New midpoints","A call table has 27 durations in [0, 6) and 21 in [6, 12) minutes. Use the new class midpoints. Estimate total minutes and mean minutes per call.",
  "hgWindow",[3,0,50,0],[270,5.625],"The midpoints are 3 and 9.",
  "The estimated total is 27 × 3 + 21 × 9 = 81 + 189 = 270.",
  "For 48 calls the mean estimate is 270 ÷ 48 = 5.625 minutes.","ordered");
ask("Do heights add?","Neighbouring bars [0, 3) and [3, 6) minutes have densities 3 and 6 respectively. Select every correct statement about replacing them with one bar.",
  "hgBars",[3,2,0,1],"The area stays 27|The new height is 4.5","The two original widths are equal. Compute the total area.",
  "The two frequencies are 9 and 18, adding to 27.",
  "The merged width is 6, giving height 27 ÷ 6 = 4.5. Counts are preserved but the original split is lost.",
  ["The area stays 27","The new height is 9","The new height is 4.5","The merged bar tells us the exact old split"]);
ask("Classify a boundary","Call durations are grouped into consecutive three-minute classes beginning at zero, with left endpoints included. Give the class numbers for 5.99 and 6.00 minutes, starting with class 1.",
  "hgBars",[3,3,0,0],[2,3],"Check whether the upper endpoint belongs to the earlier group.",
  "5.99 lies in [3, 6), which is class 2.",
  "Exactly 6.00 lies in [6, 9), which is class 3.","ordered");
ask("Estimate a partial count","There are 18 calls in [3, 6) minutes. Which statements are correct about the calls lasting from 4.5 to below 6 minutes? Select all that apply.",
  "hgWindow",[3,37.5,50,0],"An even spread suggests 9|The exact count could be 18","Compare the one-and-a-half-minute window to the original width of three.",
  "One half of 18 gives 9 under an even spread.",
  "The grouped data allow all 18 calls to be in the final one and a half minutes. The exact count is unknown.",
  ["Exactly 9 are guaranteed","An even spread suggests 9","The exact count could be 18","At least 9 are guaranteed"]);
ask("Limits of the table","A grouped call table contains frequencies 9, 18, 15 and 6 in the consecutive three-minute intervals from 0 to 12. Select every quantity it determines exactly.",
  "hgBars",[3,1,0,0],"Total number of calls|Number below 6 minutes","Distinguish complete classes from a point inside a class.",
  "The total is 48. The first two classes determine the count below 6, which is 27.",
  "The longest time and the individual values needed for the exact mean are unavailable.",
  ["Total number of calls","Exact longest duration","Number below 6 minutes","Exact mean duration"]);

section("Read a tolerance window",survey,4,[29,31],"For a tolerance cutting through bars, identify complete classes, then estimate the two partial areas separately.",
  ["Equal spread assumption","A batch has 40 pieces within a width of 8 cm. A two-centimetre slice would contain about 10 pieces if lengths were spread evenly in that class."]);
ask("Ribbon inventory","Ribbon lengths in cm are grouped as [90, 95), [95, 100), [100, 105), [105, 110) with counts 4, 16, 24 and 6. Give the count below 100 cm, then the count at least 100 cm.",
  "hgBars",[4,3,0,0],[20,30],"Combine the classes on each side of 100.",
  "Below 100 the count is 4 + 16 = 20.",
  "The remaining two classes give 24 + 6 = 30.","ordered");
ask("A tolerance claim","There are 16 ribbons in [95, 100) cm and 24 in [100, 105) cm. The target is [97.5, 102.5) cm. Which statements are valid? Select all that apply.",
  "hgWindow",[4,37.5,62.5,0],"Each interval contributes half its width|An even spread suggests 20 acceptable ribbons","Read the width of each overlap.",
  "Both overlaps are 2.5 cm wide, half of each class. The estimated count is 8 + 12 = 20.",
  "There could be more or fewer. The individual lengths are unknown.",
  ["Each interval contributes half its width","Exactly 20 must meet the target","An even spread suggests 20 acceptable ribbons","All 40 meet the target"]);
ask("Tighten a specification","There are 16 lengths in [95, 100) and 24 in [100, 105) cm. Assume an even spread in each class. Estimate the count in [97.5, 100) and the count in [100, 102.5) separately.",
  "hgWindow",[4,37.5,62.5,0],[8,12],"Take half of each count.",
  "The lower half-window covers 2.5 ÷ 5 of 16, giving 8.",
  "The upper half-window covers 2.5 ÷ 5 of 24, giving 12.","ordered");
ask("Absolute limits","Only two classes overlap a target [97.5, 102.5) cm. They are [95, 100) and [100, 105) with counts 16 and 24. Without an even spread assumption, give the least and greatest possible counts inside the target.",
  "hgWindow",[4,37.5,62.5,0],[0,40],"Imagine every length in either the excluded or the included part of its class.",
  "All 40 could miss the interval because each class contains excluded lengths.",
  "All 40 could also be inside the target. The extremes are 0 and 40.","ordered");

section("Extended · keep area proportional",hist,6,[33,35,37,39],"When widths differ, raw counts as heights distort the areas. Use frequency density so that a rectangle of twice the width and half the height keeps the same count.",
  ["A fair comparison","One class has 14 readings over width 2 and another has 20 over width 5. Their densities are 7 and 4. The second class has the larger frequency but the first has the taller bar."]);
ask("Reject a misleading chart","Repair times have counts 24 over [4, 12) minutes and 24 over [12, 24). A draft uses height 24 for both. Select the true statements.",
  "hgBars",[5,2,1,0],"The draft areas differ|The corrected densities are 3 and 2","Compare the widths 8 and 12. Toggle the trial off to correct the chart.",
  "The draft areas are 8 × 24 and 12 × 24. They differ despite the equal counts.",
  "The correct heights are 24 ÷ 8 = 3 and 24 ÷ 12 = 2.",
  ["The draft areas differ","The draft gives equal areas","The corrected densities are 3 and 2","The wider bar must be taller"]);
ask("What stays fixed?","A histogram is drawn on a frequency density scale. Which statements always hold? Select all that apply.",
  "hgArea",[24,4,8],"Area equals frequency|For a fixed positive count, doubling width halves height","Write the density equation as a product.",
  "Width times height equals frequency. With fixed frequency the height is inversely proportional to width.",
  "The tallest bar may be narrow. Height alone cannot determine the count.",
  ["Area equals frequency","For a fixed positive count, doubling width halves height","The tallest bar always contains the most observations","Widths must all be equal"]);
ask("One count, two widths","Keep 36 observations in a class. Give the density for width 6 and then the density for width 12.",
  "hgArea",[36,6,12],[6,3],"Divide the unchanged count by each width.",
  "With width 6 the height is 36 ÷ 6 = 6.",
  "With width 12 the height is 36 ÷ 12 = 3. Both areas are 36.","ordered");
ask("An early repair","A repair class runs from 0 up to 4 minutes with 16 observations. Give the width and then the height on a frequency density scale.",
  "hgBuild",[5,1,0,0],[4,4],"Start with the class boundaries.",
  "The width is 4 − 0 = 4 minutes.",
  "For area 16, the density must be 16 ÷ 4 = 4.","ordered");
ask("A wide tail","The class [24, 40) minutes contains 8 repairs. Give the width and then the density.",
  "hgBuild",[5,4,1,0],[16,0.5],"A height below one is possible.",
  "The width is 40 − 24 = 16 minutes.",
  "The height is 8 ÷ 16 = 0.5 repairs per minute.","ordered");
ask("Largest bar or largest count?","Consecutive repair intervals have widths 4, 8, 12 and 16 minutes and frequencies 16, 24, 24 and 8. Which claims are true? Select all that apply.",
  "hgBars",[5,1,0,0],"The first bar is tallest|The second and third bars have equal areas","Calculate four heights before deciding.",
  "The densities are 4, 3, 2 and 0.5. The first is tallest.",
  "The second and third areas both represent 24 observations. Neither has the greatest height.",
  ["The first bar is tallest","The second and third bars have equal areas","The first bar has the largest count","The fourth bar is tallest"]);
ask("Repair total","A histogram has widths 4, 8, 12 and 16 with densities 4, 3, 2 and 0.5. Give the total number of repairs, then the number in the last two classes.",
  "hgBars",[5,4,0,0],[72,32],"Add the areas, not the heights.",
  "The four areas are 16, 24, 24 and 8. The total is 72.",
  "The final two contain 24 + 8 = 32.","ordered");

section("Extended · recover counts",hist,8,[40,43,45,47,49],"To count observations between two boundaries, add full bar areas and the relevant parts of any cut bars. State when your answer is an estimate.",
  ["Convert an overlap","A window covers 3 units of one class at density 6 and a full width of 5 at density 2. Its area is 18 + 10 = 28. The estimate assumes uniform spread in the cut class."]);
ask("Cycle club","Distances in [0, 5) km and [5, 15) km have densities 4 and 3. Give the two frequencies in order.",
  "hgBars",[6,2,0,0],[20,30],"The second bar is twice as wide.",
  "The first area is 5 × 4 = 20.",
  "The second area is 10 × 3 = 30.","ordered");
ask("Longer rides","The bars [15, 20) and [20, 40) km have heights 5 and 1 on a density scale. Give their frequencies in order.",
  "hgBars",[6,3,0,0],[25,20],"Measure widths from the horizontal scale.",
  "The first width is 5 and the area is 25.",
  "The broader bar has width 20, so its area is 20.","ordered");
ask("Balance a missing height","There are 95 rides. The classes other than [5, 15) km contain 20, 25 and 20 rides. Give the missing frequency and then its density.",
  "hgBuild",[6,2,2,0],[30,3],"Subtract the three known counts from 95.",
  "The missing area is 95 − 65 = 30.",
  "Divide by the width 10 to obtain density 3.","ordered");
ask("At the club threshold","Classes [0, 5), [5, 15), [15, 20) and [20, 40) km contain 20, 30, 25 and 20 rides. Assume an even spread. Estimate how many are in [10, 15) and how many in [10, 20).",
  "hgWindow",[6,25,50,0],[15,40],"Take half the second class. Include the whole third class for the longer window.",
  "The first estimate is 30 ÷ 2 = 15 rides.",
  "Add 25 rides to get 40 in the longer window.","ordered");
ask("Two cut bars","A distance histogram has densities 3 in [5, 15), 5 in [15, 20) and 1 in [20, 40). Assume an even spread. Estimate the counts in [10, 20) and [10, 30), respectively.",
  "hgWindow",[6,25,75,0],[40,50],"Use only the covered widths, 5, 5 and 10.",
  "The area from 10 to 20 is 5 × 3 + 5 × 5 = 40.",
  "Add 10 × 1 = 10 for the next part to get 50.","ordered");
ask("Exactly known?","A distance histogram uses boundaries 0, 5, 15, 20 and 40 km. Which counts follow from whole bar areas alone? Select all that apply.",
  "hgBars",[6,3,0,0],"From 5 to below 20|From 15 to below 40","Both limits need to be existing boundaries.",
  "The intervals [5, 20) and [15, 40) combine complete classes.",
  "An endpoint at 10 or 25 cuts a class. A count then needs more detail or an estimate.",
  ["From 5 to below 20","From 10 to below 15","From 15 to below 40","From 20 to below 25"]);
ask("A comparison trap","In one survey 30 riders travelled [5, 15) km and 25 travelled [15, 20) km. Which statements follow? Select all that apply.",
  "hgBars",[6,2,0,0],"More rides in the first interval|Greater density in the second interval","Compare areas and heights separately.",
  "The first count exceeds the second by 5.",
  "The heights are 30 ÷ 10 = 3 and 25 ÷ 5 = 5. These grouped data do not identify any individual distance.",
  ["More rides in the first interval","Greater density in the second interval","All second-interval rides were 17.5 km","The two heights match"]);
ask("Read a density ratio","Two neighbouring classes have widths 5 and 20 km. Their counts are 25 and 20. Give the ratio of their heights in simplest whole numbers, first bar then second.",
  "hgBars",[6,4,0,0],[5,1],"Compare the densities, not just the counts.",
  "The heights are 25 ÷ 5 = 5 and 20 ÷ 20 = 1.",
  "Their ratio is 5 to 1.","ordered");
ask("Find a hidden boundary","A bar begins at 15 km, has frequency 25 and density 5 per km. Give its width, then the upper boundary in km.",
  "hgBars",[6,3,0,0],[5,20],"Rearrange frequency = width × density.",
  "Width = 25 ÷ 5 = 5 km.",
  "The upper boundary is 15 + 5 = 20 km.","ordered");
ask("Preserve the rectangle","A class of frequency 30 is redrawn from width 5 to width 10. Give the decrease in height and the change in area, in that order.",
  "hgArea",[30,5,10],[3,0],"Work out each density and compare the two products.",
  "Height falls from 6 to 3, a decrease of 3.",
  "The areas are both 30, giving zero change.","ordered");

section("Extended · reconstruct reading times",hist,6,[50,52,54],"Set out class limits, widths, counts and densities. Use the total once, then check that all the areas add to it.",
  ["A torn table","A group of 80 has recorded counts 17, 23 and 28 in three of four intervals. The missing count is 12. If its interval spans 8 units, its density is 1.5."]);
ask("The first two reading groups","Students record daily reading times. The bars for [0, 4) and [4, 10) minutes have densities 2 and 3. Give the two counts in order.",
  "hgBars",[7,1,0,0],[8,18],"Find the length of each interval before using its height.",
  "The first interval spans 4 minutes and contains 4 × 2 = 8 students.",
  "The second spans 6 minutes and contains 6 × 3 = 18 students.","ordered");
ask("Supply the lost entry","Of 60 readers, 8 read for less than 4 minutes, 18 for 4 to below 10 and 18 for at least 18. How many read for 10 to below 18 minutes? What percentage read for at least 18 minutes?",
  "hgBars",[7,3,0,0],[16,30],"Use the total and the three known counts. Use 60 as the percentage base.",
  "The known counts add to 44, leaving 16 readers in the missing class.",
  "The last class contains 18 out of 60. That is 30%.","ordered");
ask("Restore bar C","The interval [10, 18) contains 16 reading times. Give its width and the required bar height on a frequency density axis.",
  "hgBuild",[7,3,0,0],[8,2],"Try a height, then compare the area with 16.",
  "The bar occupies 18 − 10 = 8 minutes.",
  "Its height must be 16 ÷ 8 = 2 students per minute.","ordered");
ask("Two groups of eighteen","There are 18 reading times in each of [4, 10) and [18, 30). Give the density of the last interval and then the ratio of the earlier height to the later height as one number.",
  "hgBuild",[7,4,3,0],[1.5,2],"The widths are 6 and 12. A larger width spreads out the same count.",
  "For the last interval the density is 18 ÷ 12 = 1.5.",
  "The earlier density is 3, so the ratio is 3 ÷ 1.5 = 2.","ordered");
ask("Target reading time","Of 60 students, 18 are in [4, 10) and 16 in [10, 18) minutes. Estimate how many read for 6 to below 18 minutes and how many are outside this target. Assume a uniform spread within each class.",
  "hgWindow",[7,20,60,0],[28,32],"The target covers four of the six minutes in the first class given.",
  "Take four sixths of 18 and all 16. The estimate is 12 + 16 = 28.",
  "This leaves an estimated 60 − 28 = 32 students outside the target.","ordered");

section("Extended · rebuild a weather record",grouped,6,[55,57,59],"Recover the counts first. For the mean use midpoint times frequency. For a subinterval estimate how much of each area is covered.",
  ["Mean or count?","A 2 to 6 mm interval with height 5 contributes 20 days to the count. Using midpoint 4, its estimated contribution to total rainfall is 80 mm."]);
ask("Rainfall bars touch","Rainfall intervals [0, 2) and [2, 5) mm each contain 12 days. Give the two frequency densities in order.",
  "hgBuild",[8,1,4,0],[6,4],"Equal areas need different heights here.",
  "For the two-millimetre class, the density is 12 ÷ 2 = 6 days per mm.",
  "For the three-millimetre class it is 12 ÷ 3 = 4 days per mm.","ordered");
ask("Finish the rainfall graph","In a 60-day record the first three rainfall groups contain 12, 12 and 20 days. All remaining readings are in [10, 20) mm. Find the count and density of this last class.",
  "hgBuild",[8,4,0,0],[16,1.6],"Subtract the known counts and divide the remainder by the width.",
  "The last area represents 60 − 44 = 16 days.",
  "The bar is 10 units wide, so draw it up to 1.6.","ordered");
ask("Estimate total rain","Rainfall classes in mm have boundaries 0, 2, 5, 10, 20 and counts 12, 12, 20, 16 respectively. Estimate the total rainfall and the mean daily rainfall in mm.",
  "hgBars",[8,3,0,1],[444,7.4],"Use the centre of each interval as a representative amount.",
  "The estimated total is 1 × 12 + 3.5 × 12 + 7.5 × 20 + 15 × 16 = 444 mm.",
  "The counts add to 60 days. The estimated daily mean is 444 ÷ 60 = 7.4 mm.","ordered");
ask("Days below a threshold","There are 24 days with under 5 mm of rain and 20 days with 5 to below 10 mm. Assume an even spread within classes. Estimate the count below 8 mm and give its percentage of all 60 days.",
  "hgWindow",[8,0,40,0],[36,60],"Add three fifths of the third class to the first two.",
  "Count 24 + 3 × 4 = 36 days under 8 mm.",
  "This is 36 ÷ 60 × 100 = 60% of the record.","ordered");
ask("Between two rain gauges’ marks","A histogram has heights 4, 4 and 1.6 for [2, 5), [5, 10) and [10, 20) mm. Estimate the numbers of days from 3 to below 10 mm and from 10 to below 15 mm, assuming a uniform spread.",
  "hgWindow",[8,15,75,0],[28,8],"Separate the two requested windows at 10 mm.",
  "The first two heights coincide. The area from 3 to 10 is 7 × 4 = 28.",
  "The next five millimetres contribute 5 × 1.6 = 8 days.","ordered");

section("Independent check",hist,5,[60,61,62],"Check a boundary, draw an unequal bar and interpret a window that cuts through two bars.");
ask("Exit · class limits","A scale rounds up at ties to the nearest 5 g. One class includes recorded masses 30, 35, 40 and 45 g. Give its lower and upper boundaries in grams.",
  "hgRound",[30,4,3,0],[27.5,47.5],"The half-step is 2.5 g.",
  "The first included mass is 30 − 2.5 = 27.5 g.",
  "The class stops just short of 45 + 2.5 = 47.5 g.","ordered");
ask("Exit · repair bench","Repairs lasting 4 to below 12 minutes account for 24 jobs. Give the density of this bar, then the number of jobs in a neighbouring bar of width 12 and height 2.",
  "hgBuild",[5,2,1,0],[3,24],"Divide to get a height and multiply to get an area.",
  "The first width is 8, so its height is 24 ÷ 8 = 3.",
  "The neighbouring bar represents 12 × 2 = 24 jobs.","ordered");
ask("Exit · count a middle strip","Cycling distances in [5, 15) and [15, 20) km have densities 3 and 5. With an even spread in each interval, estimate how many riders cycled 9 to below 15 km and how many cycled 9 to below 18 km.",
  "hgWindow",[6,22.5,45,0],[18,33],"Mark 9, 15 and 18. Use a different height on each side of 15.",
  "The area from 9 to 15 gives 6 × 3 = 18 riders.",
  "The next three kilometres add 3 × 5 = 15 riders, giving 33 in all.","ordered");

export const histogramsDeck=assemble(course[111],groups,cards,{model:"hgBars",seed:[5,2,0,0]},{
  hook:"Two bars contain 24 repairs each. Why is one taller, and what would go wrong if we levelled their tops?",
  objective:"Read grouped data, choose class boundaries and use frequency density to draw and interpret histograms with equal or unequal widths.",
  success:"I can check each area against its frequency, repair missing bars and explain when an answer depends on an even spread.",
  codes:"Extended · E9.7 · E9.3 · C9.1 / E9.1 · C9.2 / E9.2 · C9.3 / E9.3",
  homework:"Make a table of 40 journeys using boundaries 0, 5, 15 and 30 minutes. Choose counts so the tallest bar has the fewest journeys. Draw the histogram and estimate how many journeys take less than 12 minutes. Explain your assumption.",
  examples,notes:[
    ["Core foundations","Use Q1–5, Q13, Q15–17, Q20, Q22–23, Q26, Q28–29, Q32, Q51 and Q60 to practise counts, averages, class limits and what a table can tell you."],
    ["Class limits","Adjacent continuous classes share a boundary. The notation [a, b) includes a and excludes b. Find width by subtracting lower from upper boundary."],
    ["Extended · area","Label the vertical axis frequency density. Use ~d=f/w~ and ~f=wd~. A tall bar need not contain the most observations."],
    ["Estimates","Use midpoints for the mean. To estimate a count inside a class, use a fraction of its area and state the assumption of an even spread."],
    ["Median","Accumulate areas to half the total, then divide the area still needed by the density of that bar to find how far to move along it."]
  ]
});
