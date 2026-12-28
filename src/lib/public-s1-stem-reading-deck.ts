import {advancedLessons} from "./public-advanced-lessons";
import type {S1StemReadingModel} from "./public-s1-stem-reading-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1StemReadingModel>();
const type="s1Variable",key="s1ReadLeaf",build="s1OrderLeaf",ranks="s1HalfRanks",tail="s1TailChange";
const start=(...v:number[])=>[...v,0];


section("What does the number mean?",undefined,8,[1,2,4],
  "Decide whether the record names a category, counts objects or measures a quantity. A code can have digits. A discrete variable takes separate possible values. A continuous variable can take any value in an interval, even if a device stores only a rounded reading.",
  ["Three records on a parcel","Route 17 is a category. The number of seals can be 0, 1, 2 and so on. It is discrete. The true mass is continuous. A display of 2.4 kg to the nearest tenth allows ~2.35\\le m<2.45~ kg when ties round up."]);
ask("Digits used as names","A studio labels rooms 11, 12 and 29. What type of variable is the room label on a booking?",
  type,start(1,1,0),"Categorical","Would the difference between two codes measure anything?",
  "A room may be renamed without changing any property of the booking.",
  "The digits identify a category. Their numerical average has no useful meaning here.",
  ["Continuous","Categorical","Discrete count"]);
ask("Count the possible outcomes","Select every discrete quantitative variable in a workshop register.",
  type,start(5,2,0),"Number of tool changes|Number of faulty switches","Look for counts of separate events or objects.",
  "Tool changes and faulty switches each have a whole-number count. A machine code identifies a category.",
  "Elapsed time can take values between consecutive seconds, so the underlying time is continuous.",
  ["Machine code","Number of tool changes","True elapsed time","Number of faulty switches"]);
ask("The clock rounds","A clock shows 15.6 s to the nearest tenth, with halfway cases rounded up. Give the lower and upper boundaries of the true time in seconds, in that order.",
  type,start(8,3,1),[15.55,15.65],"Take half of one step on the display.",
  "One step is 0.1 s. Half a step is 0.05 s. Subtract 0.05 from 15.6 for the lower boundary.",
  "Adding 0.05 gives the upper boundary. The possible times satisfy ~15.55\\le t<15.65~.","ordered");
ask("Separate a measurement from its display","A sensor stores the height of each seedling in whole millimetres. Select every true statement.",
  type,start(4,3,0),"The underlying height is continuous.|The stored readings occur in whole steps.","Compare the object with the recording rule.",
  "Two seedlings can differ by a fraction of a millimetre. Their underlying heights are continuous.",
  "Rounding maps a whole interval of heights to the same stored integer. Equal displays need not imply equal heights.",
  ["The underlying height is continuous.","The stored readings occur in whole steps.","Equal readings prove equal true heights.","The plant label is a measurement."]);
ask("Choose a display for an audit","There are 16 two-digit travel times in minutes. A manager wants to see the shape and recover every recorded time, including repeats. Which display meets both requirements?",
  type,start(9,3,0),"An ordered stem-and-leaf diagram with a key","Ask which display keeps one entry per observation.",
  "A grouped histogram gives the number in each interval. A box plot gives selected summaries. Neither retains every time.",
  "With an ordered stem diagram each leaf and its stem recover one observation through the key. Its rows also show clusters and gaps.",
  ["A box plot","An ordered stem-and-leaf diagram with a key","A histogram with 10-minute classes"]);

section("Read every leaf through the key",undefined,9,[6,7,8,10],
  "Read stems downwards and leaves along each row. In ~3\\mid 1\\;1\\;9~, each 1 is a separate observation. Use the key to join stem and leaf, then apply the unit. One leaf per observation makes the number of leaves the sample size.",
  ["Recover distances","The key ~4\\mid 2=4.2~ km makes ~3\\mid 0\\;8~ and ~4\\mid 1\\;1\\;5~ the distances 3.0, 3.8, 4.1, 4.1, 4.5 km. Five leaves give five values. The range is ~4.5-3.0=1.5~ km."]);
ask("A decimal key","A key gives ~2\\mid 3=2.3~ s. What time in seconds is represented by ~4\\mid 7~?",
  key,start(10,1,1),4.7,"The leaf counts tenths of a second.",
  "The stem gives 4 whole seconds. The leaf contributes ~7/10~ s.",
  "The recorded time is ~4+0.7=4.7~ s.");
ask("Count repeated values","A row ~2\\mid 2\\;2\\;9~ uses the key ~2\\mid 3=23~ s. Give the number of observations in the row and their sum in seconds, in that order.",
  key,start(6,1,0),[3,73],"Read the identical leaves separately.",
  "Read 22, 22 and 29 seconds. The row contains three observations.",
  "The sum is ~22+22+29=73~ seconds.","ordered");
ask("Cross an empty row","The key is ~1\\mid 0=10~ s. The rows are ~1\\mid 0\\;4\\;4\\;8~, ~2\\mid 2\\;2\\;9~, an empty stem 3 and ~4\\mid 0\\;2\\;7~. Find the eighth smallest time in seconds.",
  key,start(8,1,0),40,"Count how many leaves occur before stem 4.",
  "The first stem has four leaves and the second has three. The empty third row contributes no observation.",
  "Positions 1 to 7 are used. Position 8 is the first leaf on stem 4, giving 40 s.");
ask("Two-digit stem","For a mass diagram, ~12\\mid 4=1.24~ kg. Give the mass in kilograms of ~15\\mid 0~ and then the difference in kilograms between ~15\\mid 0~ and ~12\\mid 4~.",
  key,start(9,2,1),[1.5,.26],"One increment of the leaf changes mass by 0.01 kg.",
  "Read the digits 150 in hundredths of a kilogram, so the mass is 1.50 kg.",
  "The difference is ~1.50-1.24=0.26~ kg. The final zero fixes the leaf position.","ordered");
ask("Retain the unit","A diagram of swim times has least entry ~1\\mid 2~ and greatest ~3\\mid 8~. The key says ~1\\mid 2=1.2~ minutes. Find the range in seconds.",
  key,start(1,2,1),156,"Decode in minutes before converting.",
  "The extremes are 1.2 and 3.8 minutes. Their difference is 2.6 minutes.",
  "Multiply by 60 to convert. The range is ~2.6\\times60=156~ s.");

section("Build and split the rows",undefined,10,[11,12,13,15],
  "List every stem between the two extremes. Insert leaves in order and keep repeated digits. Check the leaf count against the original sample. To split a stem, put digits 0–4 on its first row and 5–9 on its second row. Show the rule and the key.",
  ["A crowded row","For 36, 31, 31, 35 and 34 minutes, write ~3\\mid 1\\;1\\;4~ on the low row and ~3\\mid 5\\;6~ on the high row. The key is ~3\\mid 4=34~ min. Counting the leaves gives five, including both occurrences of 31."]);
ask("Insert an observation","A row for times in seconds already reads ~2\\mid 1\\;4\\;7~ with ~2\\mid 1=21~. Insert 24 s. Give the four ordered leaves as separate digits in order.",
  build,start(6,2,0),[1,4,4,7],"Keep both copies of the same observation.",
  "The added time has stem 2 and leaf 4. Insert the extra 4 beside the existing 4.",
  "The completed row reads ~2\\mid 1\\;4\\;4\\;7~. The count has increased from three to four.","ordered");
ask("Find the lost time","The raw times in seconds are 22, 14, 40, 18, 14, 42, 47, 29, 10, 22. A diagram with tens stems shows ~1\\mid 0\\;4\\;8~, ~2\\mid 2\\;2\\;9~, a blank 3 and ~4\\mid 0\\;2\\;7~. Which time is missing?",
  build,start(10,1,0),14,"Check the number of leaves within each decade.",
  "The diagram has nine leaves for ten observations. It contains all three twenties and all three forties.",
  "The teens should read 10, 14, 14, 18. Only one 14 is shown, so add a second 14.");
ask("Place the boundary digits","Split the scores 21, 23, 24, 25, 27, 28 into a low row for leaves 0–4 and a high row for 5–9. Give the largest low leaf and the smallest high leaf, in that order.",
  build,start(10,2,1),[4,5],"Identify the two digits either side of the split.",
  "The low row has leaves 1, 3, 4. The high row has 5, 7, 8.",
  "The two boundary leaves are 4 and 5. The observation 25 belongs to the high row.","ordered");
ask("Keep a gap visible","A sample of ages is 12, 15, 39, 40, 40, 42. Use one stem for each decade from the youngest to the oldest. Give the number of stems and then the number of empty stems.",
  build,start(7,1,0),[4,1],"Use consecutive tens digits.",
  "List stems 1, 2, 3 and 4, giving four rows.",
  "Only stem 2 is empty. The gap shows that there are no observations from 20 to 29.","ordered");
ask("Test a proposed split","A split diagram gives 34, 35, 35, 38 as low leaves 4, 5 and high leaves 5, 8. The low rule is 0–4. Which repair preserves the sample?",
  build,start(8,3,1),"Move one 5 from low to high.","Check both the digit rule and the number of observations.",
  "Both 35s have leaf 5 and must be on the high row. The current low row contains one misplaced 5.",
  "Leave 4 on the low row and write 5, 5, 8 on the high row. This preserves the four readings.",
  ["Delete the low 5.","Move one 5 from low to high.","Move 4 to high.","Keep just one 5 in the high row."]);

section("Locate the middle of each half",undefined,13,[16,17,19,21],
  "Order the data. Use the middle observation for an odd number of values, or the mean of the two middle observations for an even number. Here we exclude a single overall median before taking the medians of the lower and upper halves. These give ~Q_1~ and ~Q_3~. Use this convention throughout this lesson.",
  ["Two even halves","Order 3, 6, 9, 14, 20, 21, 26, 30, 33. Remove the central 20 from the halves. Average 6 and 9 to get ~Q_1=7.5~. In the upper half use 26 and 30, giving ~Q_3=28~. The IQR is ~28-7.5=20.5~."]);
ask("Middle of an odd sample","Order the times 22, 14, 40, 18, 14, 42, 47 seconds. Give the median in seconds.",
  ranks,start(2,1,7),22,"Seven observations have three on either side of the median.",
  "In order the times are 14, 14, 18, 22, 40, 42, 47 s.",
  "Position ~(7+1)/2=4~ gives 22 s.");
ask("Halves after the middle is removed","For 14, 14, 18, 22, 40, 42, 47 seconds, find the lower and upper quartiles, in that order. Exclude the central 22.",
  ranks,start(1,1,7),[14,42],"Each remaining half contains three values.",
  "The lower half is 14, 14, 18. Its middle observation is 14.",
  "The upper half is 40, 42, 47. Its middle is 42. The quartiles are 14 s and 42 s.","ordered");
ask("Average both middle observations","Eight beans have lengths 10, 11, 13, 16, 19, 20, 21, 28 mm. Find the median in millimetres.",
  ranks,start(2,2,8),17.5,"Ranks 4 and 5 straddle the middle.",
  "There are eight readings. The fourth value is 16 and the fifth is 19.",
  "Their mean is ~(16+19)/2=17.5~ mm. The median need not have appeared in the sample.");
ask("A pair in each half","Eight ordered marks are 12, 19, 21, 23, 24, 25, 27, 28. Give the lower quartile, median and upper quartile in that order.",
  ranks,start(3,2,8),[20,23.5,26],"For four entries use the average of the second and third.",
  "The middle pair 23 and 24 gives 23.5. In the first four entries, ~Q_1=(19+21)/2=20~.",
  "The last four entries are 24, 25, 27, 28. Thus ~Q_3=(25+27)/2=26~. Report 20, 23.5, 26.","ordered");
ask("A repeated middle","A diagram with key ~1\\mid 2=12~ has rows ~1\\mid 0\\;2\\;7~, ~2\\mid 7~, ~3\\mid 1\\;1\\;7\\;8\\;9~ and ~4\\mid 4~. Give the median and the upper quartile in that order.",
  ranks,start(3,3,10),[31,38],"Count both leaves marked 1 on stem 3.",
  "The fifth and sixth entries are both 31, so the median is 31.",
  "The upper five are 31, 37, 38, 39, 44. The central entry is 38, giving ~Q_3=38~.","ordered");
ask("Nine leaves and an IQR","A diagram with key ~1\\mid 2=12~ has rows ~1\\mid 2\\;9~, ~2\\mid 1\\;3\\;4\\;5\\;7\\;8~ and ~3\\mid 0~. Find the interquartile range, excluding the overall median from both halves.",
  ranks,start(1,2,9),7.5,"Count four values below the median position and four above.",
  "The median is 24. The first four values give ~Q_1=(19+21)/2=20~.",
  "The last four give ~Q_3=(27+28)/2=27.5~. Subtract to get ~27.5-20=7.5~.");
ask("Locate positions before reading","A diagram has 14 leaves. Give the ranks used for the lower and upper quartiles, counting from 1, in that order.",
  ranks,start(1,3,10),[4,11],"How many observations are in each half?",
  "Each half has seven observations, so its middle is the fourth within that half.",
  "The first half starts at 1 and the second at 8. The ranks are 4 and ~7+4=11~.","ordered");

section("Change one value and test the effect",undefined,12,[23,24,26],
  "The range uses only the extremes. The interquartile range ~Q_3-Q_1~ describes the width of the middle half. If a value moves, put it back into order before deciding whether the ranks that supply the quartiles have changed.",
  ["A corrected maximum","For 2, 4, 7, 8, 12, 15, 18, 19 the range is 17 and the IQR is ~(15+18)/2-(4+7)/2=11~. Replacing 19 by 31 makes the range 29. All four values used in the IQR stay in their places, so the IQR stays 11."]);
ask("Move an extreme","In 12, 19, 21, 23, 24, 25, 27, 28, 30, 38 seconds, the 38 is corrected to 55. Give the new range and IQR in seconds, in that order.",
  tail,start(55,2,10),[43,7],"The upper half still has five values.",
  "The extremes become 12 and 55. The range is ~55-12=43~ s.",
  "Use ranks 3 and 8 for the quartiles. They are 21 and 28, giving an IQR of 7 s.","ordered");
ask("Cross the central ranks","The sample is 14, 14, 18, 22, 40, 42, 47. Replace 47 by 16. Give the new median and IQR, in that order, excluding the median from the halves.",
  tail,start(16,1,7),[18,26],"Move the corrected value into its proper position.",
  "The list becomes 14, 14, 16, 18, 22, 40, 42. The middle observation is 18.",
  "The half medians are 14 and 40. The new IQR is ~40-14=26~.","ordered");
ask("Can a far value change a quartile?","The ordered sample is 4, 9, 20. Increase 20 to 26. Exclude the middle value when taking quartiles. By how much does the IQR increase?",
  tail,start(50,2,7),6,"With three observations, each half has just one entry.",
  "The lower quartile is 4. The upper quartile changes from 20 to 26.",
  "The IQR rises from 16 to 22, an increase of 6. Resistance to extreme values depends on sample size.");
ask("Find an unknown leaf","Eight times have tens stems ~1\\mid 0\\;2\\;6\\;8~ and ~2\\mid d\\;4\\;6\\;9~ in order. Their median is 20.5 seconds. Find the digit d.",
  tail,start(23,2,8),3,"The fifth observation is 20 plus the leaf.",
  "The middle pair is 18 and ~20+d~. Thus ~18+20+d=2(20.5)=41~.",
  "Solving gives ~d=3~. The value 23 fits before 24 and restores the required median.");
ask("Judge the summaries","In a sample of 12 distinct masses only the largest mass increases. Select every summary that must stay unchanged.",
  tail,start(54,1,10),"Median|Interquartile range","Write down which ranks each summary uses.",
  "The changed value stays at rank 12. The median uses ranks 6 and 7. The quartiles use 3 and 4, then 9 and 10.",
  "These ranks are unchanged. The range increases and the total increases, so the mean also increases.",
  ["Range","Median","Mean","Interquartile range"]);

section("Exit check",undefined,8,[28,29,30],
  "Decode the key, count every leaf and state the positions behind each summary. Test any proposed missing value in the original order. Explain what information would disappear if observations were grouped.",
  ["Test a missing digit","Five times are 14, 17, ~20+d~, 26 and 27 s, in order. A median of 24 fixes the middle observation, so ~d=4~. It lies between 17 and 26. The other four observations give ~Q_1=15.5~ and ~Q_3=26.5~."]);
ask("A scale change","With key ~2\\mid 3=2.3~ m, the rows are ~1\\mid 1\\;6~, ~2\\mid 0\\;0\\;9~ and ~3\\mid 4~. Give the median and range in metres, in that order.",
  key,start(5,1,1),[2,2.3],"Use tenths, keeping both zeros on stem 2.",
  "The readings are 1.1, 1.6, 2.0, 2.0, 2.9, 3.4 m. Positions 3 and 4 give a median of 2.0 m.",
  "Subtract the extremes. The range is ~3.4-1.1=2.3~ m.","ordered");
ask("Reconstruct a low leaf","In order, eight marks are 11, ~10+d~, 18, 19, 22, 25, 31, 37. The IQR is 12. Find the digit d.",
  ranks,start(1,2,8),4,"Recover the upper quartile first.",
  "The upper quartile is ~(25+31)/2=28~. Subtract 12 to get ~Q_1=16~.",
  "Then ~10+d+18=32~, giving ~d=4~. The restored mark 14 lies between 11 and 18.");
ask("A corrected wait at the clinic","Nine waits in minutes are 8, 9, 11, 12, 15, 17, 21, 23, 48. The entry 48 should be 14. Exclude the median from each half. Give the corrected median, IQR and range, in that order.",
  tail,start(14,2,9),[14,9,15],"Insert the 14 before locating the fifth observation.",
  "Reorder as 8, 9, 11, 12, 14, 15, 17, 21, 23. The median is 14. The lower quartile is ~(9+11)/2=10~.",
  "The upper quartile is ~(17+21)/2=19~. The IQR is 9 minutes and the range is ~23-8=15~ minutes.","ordered");

export const s1StemReadingDeck=assemble(advancedLessons.find(l=>l.id==="s1StemReading")!,groups,cards,{model:build,seed:start(6,2,0)},{
  hook:"A repeated digit might be a typing error, or it might stand for a second person. How could you check which it is?",
  objective:"Choose a representation, construct and read keyed stems and calculate quartiles from the ordered observations.",
  success:"I can explain each digit, locate the ranks I used and show how correcting a value affects the summaries.",
  codes:"9709 S1 · 5.1 Representation of data · Raw observations",
  homework:"Make a stem diagram for 31, 20, 19, 26, 22, 27, 31, 38, 23 minutes. State its key. Find the median and IQR, excluding the median from each half. Replace 38 by 21 and repeat. Check by ordering all nine observations each time.",
  examples,notes:[
    ["Variable","A numerical label identifies a category. Count separate outcomes and measure continuous quantities."],
    ["Key","A leaf is one digit of one recorded value. State the place value and unit."],
    ["Rows","Keep repeated digits and gaps. Split into 0–4 and 5–9 when the rows are crowded."],
    ["Quartiles","Here an unpaired middle value is left out of both halves. Take the median within each half."],
    ["Spread","Subtract the minimum from the maximum for range and ~Q_1~ from ~Q_3~ for IQR. Restore the order after any change."]
  ]
});
