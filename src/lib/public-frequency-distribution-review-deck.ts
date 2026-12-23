import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const hist="statistics-histograms",cf="statistics-cumulative-frequency",grouped="statistics-grouped-data",
  pie="statistics-pie-charts",tables="statistics-frequency-tables";

section("Check the vertical scale",hist,8,[1,3,4],"On a density axis, read the area of a rectangle to count people. Multiply the resulting frequency by the midpoint to estimate a total time.",
  ["A climbing wall queue","A bar between 3 and 9 minutes has density 5. It represents 6 × 5 = 30 climbers. With midpoint 6 the estimated combined wait is 180 minutes."]);
ask("Museum opening","Museum waits are grouped in minutes. In a frequency density histogram the first bar spans [0, 4) at height 2, the second [4, 10) at height 4. Give their frequencies.",
  "fdLink",[1,2,0],[8,24],"Multiply each width by its own height.",
  "The first rectangle represents 4 × 2 = 8 people.",
  "The second represents (10 − 4) × 4 = 24 people.","ordered");
ask("Two later bars","The museum receives 16 visitors with waits in [10, 18) and 12 with waits in [18, 30) minutes. Give their frequency densities.",
  "fdLink",[1,3,0],[2,1],"Find both widths from the time limits.",
  "The first of these two bars spans 8 minutes and has density 16 ÷ 8 = 2.",
  "The second spans 12 minutes and has density 12 ÷ 12 = 1.","ordered");
ask("From one area to a total","A museum histogram has height 4 over [4, 10) minutes. Give the class midpoint and its contribution to the estimated total wait in minutes.",
  "fdLink",[1,2,1],[7,168],"Find the horizontal centre and the area separately.",
  "The midpoint is (4 + 10) ÷ 2 = 7. The area is 6 × 4 = 24.",
  "Estimate this part of the total by 7 × 24 = 168 minutes.","ordered");
ask("Tallest at the lunch counter","The classes [5, 15) and [15, 20) minutes contain 30 and 20 people. Give the larger of their densities, then the number of people in the taller bar.",
  "fdLink",[3,3,0],[4,20],"Compare the counts per minute.",
  "The heights are 30 ÷ 10 = 3 and 20 ÷ 5 = 4.",
  "The taller rectangle represents the smaller count of 20.","ordered");
ask("A combined lunch bar","At lunch the intervals [5, 15) and [15, 20) minutes have densities 3 and 4. Find their combined frequency and the height of a single replacement bar, giving the height to two decimal places.",
  "fdLink",[3,2,1],[50,3.33],"The new area is the sum of the two old areas.",
  "The frequencies are 10 × 3 and 5 × 4, for a total of 50.",
  "The full width is 15. The replacement height is 50 ÷ 15, about 3.33.","ordered");

section("Turn areas into running counts",cf,8,[6,8,9,10],"Plot one point at each upper boundary. A bar area equals the increase in cumulative frequency across that interval.",
  ["Connecting diagrams","If a time polygon passes through (2, 7) and (8, 25), its rise of 18 is the corresponding histogram area. The density is 18 ÷ 6 = 3 people per minute."]);
ask("The museum polygon","Museum time boundaries are 0, 4, 10, 18, 30 minutes with frequencies 8, 24, 16, 12. Give the coordinates of the cumulative point at the end of class C, the third class.",
  "fdLink",[1,3,0],[18,48],"The first point is (0, 0). Add all the counts through C.",
  "Class C ends at 18 minutes.",
  "Its running count is 8 + 24 + 16 = 48, giving (18, 48).","ordered");
ask("Restore the second class","For coat collection the cumulative points are (6, 18) and (10, 42). Give the increase in count and the frequency density between these times.",
  "fdLink",[2,2,0],[24,6],"Rise divided by run is a frequency per minute.",
  "The increase is 42 − 18 = 24 people.",
  "The time difference is 4 minutes, so the density is 24 ÷ 4 = 6.","ordered");
ask("Two lunch deadlines","A lunch queue polygon passes through (5, 10), (15, 40) and (20, 60). Using straight segments, estimate the counts below 10 minutes and below 18 minutes.",
  "fdCut",[3,10,18,0],[25,52],"Use slopes 3 and 4 for the two segments.",
  "At 10 minutes take 10 + 5 × 3 = 25.",
  "The rise from 15 to 18 minutes is 3 × 4. This gives 40 + 12 = 52.","ordered");
ask("How long for half the visitors?","There are 60 visitors. The museum polygon joins (4, 8) and (10, 32). Give the count level for the median and estimate the median in minutes.",
  "fdCut",[1,0,9.5,0],[30,9.5],"Half of 60 lies close to the upper end of the segment.",
  "Start at level 30. The rise needed from count 8 is 22.",
  "The slope is 4, so move 22 ÷ 4 = 5.5 minutes beyond 4. The estimate is 9.5.","ordered");
ask("A cumulative complement","The museum polygon has 32 people below 10 minutes and 48 below 18, from 60 visitors. Find the count in [10, 18) and then the number waiting at least 18 minutes.",
  "fdCut",[1,10,18,0],[16,12],"One answer uses two readings. The other uses the total.",
  "The class frequency is 48 − 32 = 16.",
  "The upper tail contains 60 − 48 = 12 people.","ordered");

section("Challenge a misleading histogram",hist,6,[11,13,14],"A bar chart may separate categories. For a histogram the continuous scale determines the widths and area represents frequency.",
  ["Audit by units","A density of 2.5 people per minute over an eight-minute class gives 20 people. A label of 2.5 people would describe the wrong quantity."]);
ask("Rounded queue labels","A queue timer displays whole minutes rounded to the nearest minute, with ties up. Give the exact boundaries of the class labelled 6 to 9 inclusive.",
  "hgRound",[6,4,2,0],[5.5,9.5],"Allow half a minute at each outer edge.",
  "Rounding gives a first possible time of 6 − 0.5 = 5.5.",
  "The last class value is 9. The next class starts at 9.5.","ordered");
ask("Equal areas at different widths","Two exhibition queues each contribute 24 waits to a histogram. One interval is four minutes wide and the other is eight. Give both heights in order.",
  "hgArea",[24,4,8],[6,3],"Work in people per minute.",
  "For the narrower bar use 24 ÷ 4 = 6.",
  "The wider one needs height 24 ÷ 8 = 3 to preserve the area.","ordered");
ask("A deceptive lunch display","For lunch intervals [5, 15) and [20, 30), each with 30 waits, a density histogram uses heights 3 and 3. Which conclusions are valid?",
  "fdLink",[3,4,0],"The two areas are equal|The two classes have equal widths","Check the width and then the area of each rectangle.",
  "Both widths are 10 minutes. Both areas equal 10 × 3 = 30.",
  "The times within the intervals could be distributed differently. Equal frequencies do not imply identical individual waits.",
  ["The two areas are equal","The two classes have equal widths","Every person waited exactly 10 minutes","The second class has twice as many waits"]);
ask("A hidden end time","The final lunch bar starts at 20 minutes and has frequency 30 and density 3. Give its width and its upper limit.",
  "fdLink",[3,4,0],[10,30],"Divide area by height to recover width.",
  "The width is 30 ÷ 3 = 10 minutes.",
  "The upper limit is 20 + 10 = 30 minutes.","ordered");

section("Choose a summary",grouped,9,[15,16,18,20],"A midpoint estimate uses all the classes. Percentiles come from levels on the cumulative graph. Indicate the assumption for any partial bar.",
  ["Interpolating a quartile","In a sample of 80, the lower quartile uses count 20. If a line joins (5, 12) and (9, 28), the level 20 is halfway along. Estimate 7 minutes."]);
ask("The museum mean","Wait groups have midpoints 2, 7, 14, 24 minutes and counts 8, 24, 16, 12. Estimate the total number of minutes spent waiting and the mean per visitor.",
  "fdLink",[1,1,1],[696,11.6],"Sum the four frequency products, then divide by the number of visitors.",
  "The products add to 16 + 168 + 224 + 288 = 696 minutes.",
  "The sample has 60 visitors, so the estimate is 696 ÷ 60 = 11.6 minutes.","ordered");
ask("Why two estimates differ","For the same grouped museum waits the mean estimate is 11.6 minutes and the median estimate is 9.5 minutes. Select all valid statements.",
  "fdCut",[1,0,9.5,1],"The mean uses midpoint products|The median uses the level for 30 out of 60","Think about how the long waits contribute to the mean.",
  "The mean uses a representative time from each class, including the longest waits.",
  "The median is read from half the total count. The two methods can give different results for the same data.",
  ["The mean uses midpoint products","The median uses the level for 30 out of 60","At least one estimate must be wrong","Every visitor waited for the mean time"]);
ask("Coat collection quartiles","For 72 people the coat collection polygon includes (6, 18), (10, 42) and (20, 62). Estimate the lower and upper quartile times in minutes.",
  "fdCut",[2,6,16,0],[6,16],"Use counts 18 and 54. Only the second needs a partial interval.",
  "At count 18 the reading is 6 minutes.",
  "From 42 to 54 requires a rise of 12. At two per minute move 6 beyond 10, reaching 16.","ordered");
ask("Museum quartiles","For 60 museum visitors the straight polygon passes through (4, 8), (10, 32) and (18, 48). Estimate the quartile times for the middle half.",
  "fdCut",[1,5.75,16.5,0],[5.75,16.5],"Locate the 15th and 45th counts on different slopes.",
  "At the lower level, move 7 ÷ 4 minutes beyond 4 to reach 5.75.",
  "At the upper level move (45 − 32) ÷ 2 minutes beyond 10 to reach 16.5.","ordered");
ask("Width of the middle window","A museum sample of 60 has estimated quartile times 5.75 and 16.5 minutes. Give the IQR and the approximate number in this window.",
  "fdCut",[1,5.75,16.5,1],[10.75,30],"The IQR uses time units. The middle half uses counts.",
  "The estimated IQR is 16.5 − 5.75 = 10.75 minutes.",
  "The middle half contains about 30 visitors.","ordered");
ask("A window split in two","A museum histogram has densities 4 over [4, 10) and 2 over [10, 18). Assume an even spread. Estimate the numbers waiting from 7 to below 10 and from 7 to below 14 minutes.",
  "fdCut",[1,7,14,0],[12,20],"Separate the two rectangular areas.",
  "Three minutes at density 4 give 12 people.",
  "Four more minutes at density 2 add 8, giving 20 people in all.","ordered");

section("Display grouped frequencies",tables,5,[21,22],"Tabulate the class frequencies before drawing a second display. Each observation contributes to exactly one class.",
  ["A pie chart for 45 people","Each person represents 360° ÷ 45 = 8°. A class of nine people needs a sector of 72°, irrespective of its width on a time axis."]);
ask("Four areas at lunch","A histogram for a lunch queue has class widths 5, 10, 5, 10 minutes and densities 2, 3, 4, 3. Give the total count and the count in the third group.",
  "fdLink",[3,3,0],[90,20],"Sum all the areas before singling out group C.",
  "The four rectangles give 10 + 30 + 20 + 30 = 90 people.",
  "Group C contains 5 × 4 = 20 people.","ordered");
ask("Core · tally the long waits","Lunch waits in [0, 5), [5, 15), [15, 20), [20, 30) have counts 10, 30, 20 and 30. A display needs only two categories. Give the counts below 15 and at least 15 minutes.",
  "fdLink",[3,2,1],[40,50],"Put a reading of exactly 15 in the later category.",
  "The lower group contains 10 + 30 = 40 people.",
  "The other two classes contain 20 + 30 = 50.","ordered");

section("Link counts to sector angles",pie,6,[23,24,25],"For a pie chart, the fraction of the complete turn matches the fraction of the sample. For a histogram with unequal widths, use area to find that fraction.",
  ["From sector to bar","An angle of 90° represents a quarter of all 80 waits, giving 20 waits. In a four-minute class, the corresponding density is 5."]);
ask("Core · select the correct sector","The lunch queue has 90 people. A class of 20 is drawn on a pie chart. Select the true statements.",
  "fdSector",[3,3,40,0],"One person represents 4°|The class requires 80°","Divide a full turn by the number of people.",
  "The unit contribution is 360° ÷ 90 = 4°.",
  "Multiply by 20 for 80°. The class width does not enter this calculation.",
  ["One person represents 4°","The class requires 80°","The class requires 20°","The sector must be a right angle"]);
ask("Three scales for one class","A coat collection class contains 24 of 72 people and covers four minutes. Which values should appear on a pie chart and a frequency density histogram?",
  "fdSector",[2,2,90,0],"A 120° sector|A density of 6","Use the fraction of the total for a sector and the width for a density.",
  "One third of 360° is 120°.",
  "The density is 24 ÷ 4 = 6 people per minute.",
  ["A 120° sector","A density of 6","A 24° sector","A density of 18"]);
ask("Core · recover a class from an angle","A museum survey of 60 people has a pie sector of 96°. Give the number of people represented by the sector and the remaining angle in degrees.",
  "fdSector",[1,3,96,0],[16,264],"A full turn consists of 60 equal six-degree shares.",
  "The sector represents 96 ÷ 6 = 16 visitors.",
  "The other sectors total 360 − 96 = 264 degrees.","ordered");

section("Reconstruct a missing distribution",cf,11,[26,27,28,30],"Recover missing classes from totals and justify any interpolation. Use a second display to check the result.",
  ["One class is missing","A polygon for 150 people rises from 70 to 115 across a nine-minute interval. Its histogram bar has height 45 ÷ 9 = 5. Halfway through the interval, the straight polygon estimates 92.5 people below the threshold."]);
ask("Missing coat bar","The coat collection sample has 72 waits. Classes other than [10, 20) contain 18, 24 and 10 people. Give the missing frequency and its density.",
  "fdLink",[2,3,0],[20,2],"Subtract the known frequencies from the total.",
  "The known areas sum to 52. There are 72 − 52 = 20 waits left.",
  "They occupy 10 minutes, so the required height is 2.","ordered");
ask("A false reconstruction","A student uses the counts 18, 24, 20, 10 directly as heights for the coat queue intervals of widths 6, 4, 10, 10. Which errors or corrections can you identify?",
  "fdLink",[2,1,0],"The first trial area is 108|The correct last height is 1","For each bar check whether width times height gives the intended count.",
  "The first trial area is 6 × 18 = 108 instead of 18.",
  "The last interval has 10 people in 10 minutes. Its correct density is 1.",
  ["The first trial area is 108","The correct last height is 1","The trial areas are proportional to all four counts","The correct second height is 24"]);
ask("A twelve-minute target","For coat collection a straight polygon runs from (10, 42) to (20, 62). There are 72 people. Select the valid estimates at 12 minutes.",
  "fdCut",[2,0,12,0],"46 people wait below 12 minutes|26 people wait at least 12 minutes","Use the rise over two minutes, then the complement.",
  "The segment rises by two per minute. At 12 minutes the estimate is 42 + 4 = 46.",
  "The remaining 72 − 46 = 26 are estimated to wait at least 12 minutes.",
  ["46 people wait below 12 minutes","26 people wait at least 12 minutes","Exactly 46 people must wait below 12 minutes","12 is the median wait"]);
ask("A guarantee at lunch","At the lunch counter 60 of 90 people wait below 20 minutes. The polygon then rises to 90 at 30 minutes. Which statements hold on the straight-line model?",
  "fdCut",[3,0,24,0],"At 24 minutes the reading is 72|The estimated 80th percentile is 24 minutes","Work from count 60 to 80% of 90.",
  "A four-minute rise adds 4 × 3 = 12, giving 72.",
  "Since 72 ÷ 90 = 0.8, the estimated 80th percentile is 24 minutes.",
  ["At 24 minutes the reading is 72","The estimated 80th percentile is 24 minutes","At 24 minutes the reading is 80","The highest 20% all wait exactly 24 minutes"]);
ask("Two readings and a claim","For 60 museum visitors a grouped polygon gives estimated readings 20 at 7 minutes and 40 at 14 minutes. Select every supported claim.",
  "fdCut",[1,7,14,1],"About 20 visitors wait in [7, 14)|The estimated fraction in the window is one third","Use a difference, then compare with the sample size.",
  "The estimated count is 40 − 20 = 20, giving 20 ÷ 60 = one third.",
  "These are estimates inside classes. They do not force a particular count next time.",
  ["About 20 visitors wait in [7, 14)","The estimated fraction in the window is one third","The sample contains exactly 40 waits of 14 minutes","The next 60 visitors must include 20 in the window"]);

section("Independent check",hist,7,[31,32,33],"Translate an interval into a density, a sector and a cumulative estimate.");
ask("Exit · infer density from a rise","The lunch polygon rises from (15, 40) to (20, 60). Give the frequency and histogram height for this class.",
  "fdLink",[3,3,0],[20,4],"The rise measures the number of observations.",
  "The frequency is 60 − 40 = 20 people.",
  "Divide by the 5-minute width to get a density of 4.","ordered");
ask("Exit · a pair of sectors","For the 72 coat collection waits, the first two classes have frequencies 18 and 24. Give their pie sector angles in degrees.",
  "fdSector",[2,1,60,0],[90,120],"Find the angle for one person and scale it twice.",
  "One person represents 360° ÷ 72 = 5°. The first class needs 18 × 5 = 90 degrees.",
  "The second class needs 24 × 5 = 120 degrees.","ordered");
ask("Exit · finish the interval","A museum polygon rises from (4, 8) to (10, 32) and then to (18, 48). Estimate the count below 8 minutes and the number from 8 to below 16 minutes using straight joins.",
  "fdCut",[1,8,16,0],[24,20],"Find both cumulative readings before taking their difference.",
  "At 8 minutes the count is 8 + 4 × 4 = 24.",
  "At 16 minutes it is 32 + 6 × 2 = 44. The difference is 20.","ordered");

export const distributionsReviewDeck=assemble(course[113],groups,cards,{model:"fdLink",seed:[2,2,0]},{
  hook:"A single group produces a bar of height 6, a rise of 24 and an angle of 120°. Could all three diagrams be right?",
  objective:"Connect frequency tables, histograms, cumulative polygons and sectors to compare waiting times and judge estimates.",
  success:"I can translate between a bar area, a rise and a sector, and explain whether a count is exact or estimated.",
  codes:"Extended · E9.7 · E9.6 · E9.3 · C9.1 / E9.1 · C9.4 / E9.4",
  homework:"Invent three unequal waiting-time classes for 36 people. Draw a pie chart, histogram and cumulative polygon. Ask a partner to recover one class count from each diagram and explain how the scales differ.",
  examples,notes:[
    ["Core connections","Use Q22–23, Q25 and Q32 for grouping frequencies and interpreting sectors. The density and cumulative frequency work is Extended."],
    ["Frequency","Read the vertical scale first. A frequency density of d across width w represents ~wd~ people. Use adjacent rectangles for continuous classes."],
    ["Running totals","The increase across an interval equals its frequency. Subtract two cumulative readings to count values between their time limits."],
    ["Sectors","For frequency f out of N, the angle in degrees is ~360f/N~. Use the count even if the histogram bars have different widths."],
    ["Estimates","Use midpoints for a grouped mean. For a percentile use a percentage of the count. Straight joins imply an even spread in the class."]
  ]
});
