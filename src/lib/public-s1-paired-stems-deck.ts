import {advancedLessons} from "./public-advanced-lessons";
import type {S1PairedStemsModel} from "./public-s1-paired-stems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1PairedStemsModel>();
const read="s1ReadPair",build="s1GrowPair",compare="s1ComparePair",lost="s1LostDigit",pool="s1PoolGroups";
const start=(...v:number[])=>[...v,0];


section("Read outwards from a shared stem",undefined,8,[1,2,4],
  "Two samples can share a column of stems when their units and place values agree. Read the left group A from the stem towards the left. Read group B from the stem towards the right. The two-sided key ~6\\mid 2\\mid 3~ can mean 26 s in A and 23 s in B.",
  ["Two queues","With tens stems in minutes, ~9\\;4\\;1\\mid 1\\mid 0\\;5~ gives A waits of 11, 14, 19 and B waits of 10, 15. A has three observations on the row and B has two. They do not have to be paired people."]);
ask("Read a two-sided key","A diagram uses tens stems for seconds. In ~6\\mid 1\\mid 4~, give the left time and then the right time in seconds.",
  read,start(2,1,0),[16,14],"Both leaves use the same tens digit.",
  "On the left, stem 1 and leaf 6 give ~10+6=16~ seconds.",
  "On the right, stem 1 and leaf 4 give ~10+4=14~ seconds. Report 16, 14.","ordered");
ask("Find the first A observation","The first non-empty row for A reads ~8\\;5\\;5\\;2\\mid 3\\mid 1\\;4~. The middle digit is tens and A is left. Give the smallest A value and the number of occurrences of 35 in A, in that order.",
  read,start(1,3,0),[32,2],"Start at the vertical line on the A side.",
  "From the stem outwards, read 32, 35, 35, 38. The leaf 2 lies nearest to the stem.",
  "The minimum in A is 32. Two separate leaves record 35.","ordered");
ask("A key in tenths","The key ~8\\mid 4\\mid 1~ means 4.8 kg in A and 4.1 kg in B. For the row ~9\\;6\\mid 5\\mid 2\\;3\\;7~, give the largest A mass and then the smallest B mass on the row, in kilograms.",
  read,start(7,2,0),[5.9,5.2],"Each leaf is worth a tenth of a kilogram.",
  "The A entries are 5.6 and 5.9. The larger value lies furthest from the stem.",
  "On the right the entries are 5.2, 5.3, 5.7. The smallest is 5.2. Give 5.9 and 5.2.","ordered");
ask("Count one side only","In increasing stem order the A leaves on the left read 6 6 2, then 6 5 2 0, then 5. The stems are 1, 2, 3 in tens. Give the fifth smallest A value.",
  read,start(5,1,0),22,"Count the three leaves on stem 1, then start again next to stem 2.",
  "The first three values are 12, 16, 16. The fourth is 20, nearest to the next stem.",
  "The next leaf is 2 on stem 2. Rank 5 is 22.");
ask("An empty left row","On a row of a back-to-back diagram the left side is empty. On the right there are three leaves. Select every valid conclusion.",
  read,start(8,2,1),"A contributes no observations to this row.|B contributes three observations to this row.","An empty row carries no leaf, even a zero.",
  "Each leaf represents one observation on its own side. A contributes zero and B contributes three here.",
  "Other rows may contain different numbers. A blank side does not record a value ending in zero.",
  ["A contributes no observations to this row.","A has a zero leaf.","B contributes three observations to this row.","B has the larger sample overall."]);

section("Construct a fair comparison",undefined,9,[6,7,9,10],
  "Convert both samples to one unit. Place the stems in order through the full combined range, then build each side independently. In the finished diagram left leaves decrease from left to right and right leaves increase. Count each side against its source list.",
  ["Build one row","A records 42, 49, 42 and B records 47, 40 minutes. Use ~2\\mid 4\\mid 7~ for A 42 and B 47. The completed row is ~9\\;2\\;2\\mid 4\\mid 0\\;7~. Read back both 42s to check."]);
ask("Place the left leaves","A times are 20, 22, 25, 26 seconds. With tens stem 2 in the centre, give the four A leaf digits as they appear from left to right on the page.",
  build,start(8,1,0),[6,5,2,0],"Put the smallest leaf beside the stem.",
  "Strip the tens digit. The four leaves are 0, 2, 5, 6 in increasing order.",
  "The left side grows leftwards. On the page the row is 6, 5, 2, 0 followed by stem 2.","ordered");
ask("Repair the right row","For B times of 29, 23, 26, 20, 24 seconds, the right row on stem 2 shows 0, 3, 4, 9. Give the missing digit and its final position counted from the stem, in that order.",
  build,start(7,1,1),[6,4],"Match every time to one leaf.",
  "Time 26 is missing. Insert leaf 6 between 4 and 9.",
  "The correct order is 0, 3, 4, 6, 9. The new digit 6 occupies position 4.","ordered");
ask("Convert first","One machine records 1.2, 1.5, 1.7 minutes. A second records 74, 90, 96 seconds. Use whole seconds with tens stems. Give the smallest and largest stem required, in that order.",
  build,start(6,3,1),[7,10],"Convert all three minute values before choosing stems.",
  "Multiplying by 60 gives 72, 90, 102 seconds. The combined minimum is 72 s and the maximum is 102 s.",
  "A tens stem may have two digits. The full stem range is 7 through 10.","ordered");
ask("Audit the repeats","A lists 13, 13, 18, 20. B lists 11, 18, 18, 22. A proposed tens diagram has ~8\\;3\\mid 1\\mid 1\\;8~ and ~0\\mid 2\\mid 2~. Give the missing A and B times in that order.",
  build,start(3,1,0),[13,18],"Check multiplicities on each side independently.",
  "The left leaves recover 13, 18, 20. There should be two 13s.",
  "The right leaves recover 11, 18, 22. There should be two 18s. Restore 13 in A and 18 in B.","ordered");
ask("Different sample sizes","A has 8 waits with 4 under 20 s. B has 12 waits with 5 under 20 s. Which comparison is justified?",
  build,start(5,2,1),"The fraction under 20 s is larger in A.","Compare fractions with their own denominators.",
  "For A the fraction is ~4/8=1/2~. For B it is ~5/12~.",
  "Since ~6/12>5/12~, the sample fraction is larger in A even though B has one more short wait.",
  ["The fraction under 20 s is larger in A.","The fraction under 20 s is larger in B.","The two fractions are equal."]);

section("Compare centre and spread in context",undefined,13,[11,12,14,16],
  "For each sample separately find the median. Use the medians of the lower and upper halves for the quartiles, excluding an unpaired middle observation. Compare the medians for a typical value and compare IQRs for the spread of the middle halves. Name the groups and give units.",
  ["Two cutting machines","Typical cutting times measured by the medians are 31 s for A and 34 s for B. Quartiles of 25 and 36 give A an IQR of 11 s. Quartiles of 32 and 37 give B an IQR of 5 s. A is typically quicker by 3 s, while the middle half of B times is less spread out by 6 s."]);
ask("Trace both centres","A times are 12, 16, 16, 20, 22, 25, 26, 35 s. B times are 14, 18, 20, 23, 24, 26, 29, 32 s. Give the median of A and then the median of B in seconds.",
  compare,start(0,1,0),[21,23.5],"Each group of eight has two middle positions.",
  "Use the fourth and fifth A times. Their mean is ~(20+22)/2=21~ s.",
  "For B the same ranks give ~(23+24)/2=23.5~ s. The typical time by median is smaller for A.","ordered");
ask("Measure the two middle halves","For A times 12, 16, 16, 20, 22, 25, 26, 35 and B times 14, 18, 20, 23, 24, 26, 29, 32, give the two IQRs in seconds, A first.",
  compare,start(0,1,0),[9.5,8.5],"Average ranks 2 and 3, then ranks 6 and 7 in each sample.",
  "A has quartiles 16 and 25.5. Their difference is 9.5 s.",
  "B has quartiles 19 and 27.5. Their difference is 8.5 s, a slightly smaller middle spread.","ordered");
ask("Distinguish two spreads","A has minimum 12, quartiles 16 and 25.5, maximum 35. B has minimum 14, quartiles 19 and 27.5, maximum 32. Give the excess of A over B for the range and then for the IQR.",
  compare,start(0,1,1),[5,1],"Compare like measures.",
  "The ranges are ~35-12=23~ and ~32-14=18~. Their difference is 5.",
  "The IQRs are ~25.5-16=9.5~ and ~27.5-19=8.5~. Their difference is 1.","ordered");
ask("Make a qualified claim","For a repair job, A has median 24 minutes and IQR 5.5 minutes. B has median 23 minutes and IQR 14.5 minutes. Select every supported conclusion about these samples.",
  compare,start(0,2,0),"B has a lower typical time by median.|The middle half of A is less spread out.","A middle value and a middle spread answer different questions.",
  "B has a median 1 minute lower, so the typical B job by median took less time.",
  "A has the smaller IQR by 9 minutes. These summaries cannot establish that every B job was faster or explain a cause.",
  ["B has a lower typical time by median.","Every B job was faster.","The middle half of A is less spread out.","The times prove that B has better equipment."]);
ask("Same centre, different consistency","The ordered times in A are 19, 20, 22, 24, 24, 25, 26, 27. In B they are 17, 19, 19, 24, 24, 29, 31, 38. Give the common median and then the excess of B IQR over A IQR in seconds.",
  compare,start(0,3,0),[24,6.5],"Check both central pairs before finding the half medians.",
  "Both middle pairs are 24, 24. The quartiles of A are 21 and 25.5, giving an IQR of 4.5.",
  "For B the quartiles are 19 and 30, giving an IQR of 11. The difference is ~11-4.5=6.5~ s.","ordered");
ask("A fixed delay","B has median 23 seconds and quartiles 17 and 31.5 seconds. A timing fault added 3 seconds to every B time. Give the corrected median and corrected IQR, in that order.",
  compare,start(-3,2,0),[20,14.5],"Translate each ordered observation by the same amount.",
  "Subtract 3 from the median to get 20 s. The quartiles become 14 and 28.5 s.",
  "The new IQR is ~28.5-14=14.5~ s. The two equal corrections cancel in a difference.","ordered");

section("Recover an observation and check its place",undefined,12,[17,18,19,21],
  "A stated mean fixes the total through ~\\sum x=n\\bar x~. A median fixes one position or a middle pair. Use the correct count after a change, recover the complete observation, then check that the digit is possible and remains between its neighbours.",
  ["A new observation","Seven delivery times total 135 minutes. With one more time the mean becomes 20 minutes. The required total is ~8\\times20=160~. The new time is ~160-135=25~ minutes. It belongs on stem 2 as leaf 5, between 22 and 28."]);
ask("Use all eight entries","A line has eight times 12, 16, 18, 21, ~20+d~, 29, 30, 38 s, in order. Their mean is 23.5 s. Find the digit d.",
  lost,start(4,1,0),4,"Recover the whole missing time first.",
  "The required sum is ~8(23.5)=188~ s. The seven known times sum to 164, leaving 24 s.",
  "Since ~20+d=24~, the digit is 4. The restored time lies between 21 and 29.");
ask("Test an impossible total","An ordered row of data is 10, 17, 20, 22, ~20+d~, 25, 28, 36. Its total is said to be 186. Which verdict is correct?",
  lost,start(8,2,0),"The total forces a value outside its position.","A digit can be valid yet be in the wrong place.",
  "The known sum is 158. Subtract it from 186 to get 28. This is on stem 2 with leaf 8.",
  "The entry must be between 22 and 25. A 28 cannot occupy this position, so the conditions conflict.",
  ["The only solution is d = 8.","The total forces a value outside its position.","The total requires a negative digit.","Every digit from 2 to 5 works."]);
ask("Use an even median","Six ordered scores are 15, 19, ~20+d~, 27, 33, 35. Their median is 25.5. Find d.",
  lost,start(4,1,0),4,"Double the median to recover the middle sum.",
  "The two middle scores total ~2(25.5)=51~. The missing score is ~51-27=24~.",
  "This lies between 19 and 27. With tens stem 2 its leaf is 4.");
ask("Use a quartile instead","Eight times in order are 13, 14, 16, 18, 20, ~20+d~, 26, 33 s. The upper quartile is 25.5 s. Find d.",
  lost,start(5,3,0),5,"Use the middle pair of the last four.",
  "The upper half is 20, ~20+d~, 26, 33. Its middle pair totals 51.",
  "The missing time is ~51-26=25~ s. Its digit is 5, correctly placed between 20 and 26.");
ask("Two unknowns on one row","Two missing observations on stem 2 have leaves a and b, with ~a\\le b~. Their sum as observations is 50 and the larger exceeds the smaller by 4. Give a and b in that order.",
  lost,start(3,2,-3),[3,7],"Write both observations as 20 plus a digit.",
  "From ~40+a+b=50~ we have ~a+b=10~. The difference gives ~b-a=4~.",
  "Adding gives ~2b=14~, so ~b=7~ and ~a=3~. Check that 23 and 27 sum to 50.","ordered");
ask("New count after a removal","Nine jobs have a mean of 24 minutes. After one entry is removed the mean of the others is 23 minutes. What time in minutes was removed?",
  lost,start(7,1,3),32,"The two means belong to different counts.",
  "The original sum is ~9(24)=216~ minutes. The remaining eight jobs total ~8(23)=184~.",
  "Subtracting gives ~216-184=32~ minutes. Adding that time back restores the mean of 24.");

section("Mixed extension · pool two samples",undefined,10,[23,24,26],
  "Add sample sizes and totals before dividing. With unequal sizes, the larger group carries more weight. For an extension into variation use descriptive variance ~\\sigma^2=\\sum x^2/n-\\bar x^2~. Recover a group total of squares as ~n(\\sigma^2+\\bar x^2)~. Keep exact totals until the end.",
  ["Two repair teams","Two times with mean 12 s and SD 1 s contribute a total of 24 and sum of squares ~2(1+144)=290~. Three times with mean 17 s and SD 2 s contribute 51 and ~3(4+289)=879~. The pooled mean is ~75/5=15~ s. Variance is ~1169/5-225=8.8~ square seconds."]);
ask("Combine unequal groups","Four observations in A have mean 16. Six observations in B have mean 26. Find the mean of all ten observations.",
  pool,start(6,1,4),22,"Weight each mean by its sample size.",
  "The totals are ~4(16)=64~ and ~6(26)=156~.",
  "Their sum is 220 for ten observations. Divide by 10 to get 22. The simple average of the means would give both groups the same weight.");
ask("Recover the second mean","Five times in A average 18 s. With seven B times included, the combined mean is 25 s. Give the mean of B in seconds.",
  pool,start(7,2,5),30,"Subtract the contribution of A from the pooled total.",
  "The total for 12 times is ~12(25)=300~ s. A contributes ~5(18)=90~ s.",
  "B contributes 210 s from seven times. Its mean is ~210/7=30~ s.");
ask("Recover squares from one group","A set of eight observations has mean 15 and descriptive standard deviation 3. Give the sum of observations and the sum of their squares, in that order.",
  pool,start(4,3,8),[120,1872],"The variance is the square of the standard deviation.",
  "The total is ~8(15)=120~. The mean square is ~3^2+15^2=234~.",
  "Multiply 234 by 8 to obtain ~\\sum x^2=1872~.","ordered");
ask("Two constant groups","Three times in A are all 10 s and three times in B are all 18 s. Find the combined mean in seconds and descriptive standard deviation in seconds, in that order.",
  pool,start(3,1,3),[14,4],"A group with zero spread can still have a different centre.",
  "The six values have total ~3(10)+3(18)=84~, so the mean is 14 s.",
  "Every observation lies 4 seconds from 14. The mean squared deviation is 16, and the standard deviation is 4 s.","ordered");
ask("Which facts are sufficient?","For two samples of different sizes you know both sizes, both means and both descriptive standard deviations. Which combined summaries can always be calculated?",
  pool,start(7,2,4),"Mean|Descriptive standard deviation","Which sums can be reconstructed?",
  "The sizes and means give the two totals. The standard deviations also give the two sums of squares.",
  "Pooling these determines the mean and descriptive standard deviation. It does not fix the order statistics needed for the median or IQR.",
  ["Mean","Median","Descriptive standard deviation","Interquartile range"]);

section("Exit check",undefined,8,[28,29,30],
  "Read each group separately before making a comparison. Report the size of a difference as well as its direction. When a value is missing, test both the numerical condition and its location.",
  ["Check a comparison","A median of 16 s against B at 19 s gives A a typical saving of 3 s. With IQRs of 8 s for A and 5 s for B, the middle half of A is more spread out by 3 s. The diagram cannot tell us why."]);
ask("Two rows, two samples","A is on the left. With tens stems in seconds the complete rows are ~8\\;5\\;2\\mid 1\\mid 4\\;9~ and ~9\\;1\\mid 2\\mid 0\\;6\\;8~. Give the median of A and then the median of B in seconds.",
  read,start(3,2,1),[18,20],"There are five leaves on each side.",
  "A in order is 12, 15, 18, 21, 29. Its middle value is 18.",
  "B in order is 14, 19, 20, 26, 28. Its middle value is 20. The A median is lower by 2 s.","ordered");
ask("A comparison with one missing leaf","A records 12, 16, 20, 24, 28 minutes. B in order is 14, 18, ~20+d~, 26, 32 minutes. B has median 3 minutes above A. Find d and then the IQR of B, excluding its median.",
  lost,start(3,1,-1),[3,13],"First recover the middle B value. Then use two observations in each half.",
  "A has median 20. B must have median 23, so ~d=3~. It fits between 18 and 26.",
  "The half medians are ~(14+18)/2=16~ and ~(26+32)/2=29~. Hence ~\\mathrm{IQR}=29-16=13~ minutes.","ordered");
ask("The forgotten entry","The first eight records in A total 176. The four records in B have mean 30. A further B record was missed. After it is added, the combined mean is 25. Find the missing observation and the corrected mean of B, in that order.",
  pool,start(5,3,8),[29,29.8],"The corrected sample contains thirteen observations.",
  "The original B total was ~4(30)=120~. The target combined sum is ~13(25)=325~. The missing observation is ~325-176-120=29~.",
  "B now has five observations and total 149. The corrected mean is ~149/5=29.8~. Check ~176+149=325~.","ordered");

export const s1PairedStemsDeck=assemble(advancedLessons.find(l=>l.id==="s1PairedStems")!,groups,cards,{model:read,seed:start(4,1,0)},{
  hook:"Two lanes share a clock. Can one give a shorter typical wait while the other gives more consistent waits?",
  objective:"Read and construct mirrored rows, compare a centre and a spread, and recover missing records from totals and positions.",
  success:"I can justify a comparison in context and check a missing value against all the given information.",
  codes:"9709 S1 · 5.1 Representation of data · Two samples",
  homework:"For A waits of 15, 19, 21, 21, 27, 29 and B waits of 12, 17, 18, 24, 28, 33 minutes, draw a back-to-back diagram with a two-sided key. Compare the medians and IQRs. One extra wait raises the overall mean to 23 minutes. Find it and check the total.",
  examples,notes:[
    ["Direction","Move away from the stem on each side. Keep the units and scale common."],
    ["Comparison","A lower median wait is a shorter typical wait. A smaller IQR indicates less spread in the middle half."],
    ["Position","A result must fit its stem and both neighbours, including any allowed ties."],
    ["Totals","Multiply each mean by its own sample size. Recount after an addition or removal."],
    ["Extension","Add sums of squares and totals before finding the descriptive variance with divisor n."]
  ]
});
