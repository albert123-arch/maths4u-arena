import {advancedLessons} from "./public-advanced-lessons";
import type {S1CombiningModel} from "./public-s1-combining-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1CombiningModel>();
const lever="s1MeanLever",target="s1GroupTarget",stack="s1MomentStack",split="s1SplitSpread",coded="s1SharedScale";
const start=(...v:number[])=>[...v,0];


section("Give each reading one vote",undefined,9,[1,3,5],
  "Pooling joins the observations in two disjoint groups. A mean is a total divided by a count. Rebuild each total first. For sizes ~a,b~ and means ~u,v~, the new mean is ~m=(au+bv)/(a+b)~. If ~u<v~ and both sizes are positive, ~u<m<v~.",
  ["Two cutting benches","Five strips from one bench average 18 cm and fifteen from the other average 22 cm. Together they measure ~5(18)+15(22)=420~ cm. The average length is ~420/20=21~ cm. It lies nearer 22 because three quarters of the strips came from that bench."]);
ask("Restore the total length","Four ribbons have mean length 4 m and eight have mean length 12 m. Find the total length in metres and the exact combined mean in metres, in that order.",
  lever,start(8,1,4),[112,"28/3"],"Give the second group twice as much weight.",
  "The two lengths are ~4(4)=16~ and ~8(12)=96~ metres. Their total is 112 m.",
  "There are 12 ribbons, so the mean is ~112/12=28/3~ m. The midpoint 8 would give the groups equal weight.","ordered");
ask("Count all the visits","Six workshop sessions averaged 6 visitors each. Four other sessions averaged 16 each. Each session counts once. Find the average number of visitors per session across all ten.",
  lever,start(4,2,5),10,"Count visits before dividing by sessions.",
  "The first six account for 36 visits and the other four for 64.",
  "Divide the combined 100 visits by 10 sessions. The mean is 10 visitors.");
ask("Measure the pull","Eight readings have mean 8 and four have mean 14. Find the distances of the combined mean from 8 and from 14, in that order.",
  lever,start(4,3,3),[2,4],"Compare both distances with the group sizes.",
  "The combined mean is ~(8(8)+4(14))/12=120/12=10~.",
  "The distances are ~10-8=2~ and ~14-10=4~. Their weighted values agree because ~8(2)=4(4)~.","ordered");
ask("A mean without the counts","Two non-empty groups of scores have means 22 and 28. Their sizes are unknown. Select every statement that must hold for the combined mean.",
  lever,start(6,2,3),"It exceeds 22.|It is below 28.","Try both a tiny first group and a tiny second group.",
  "If the second group has fraction ~p~ of all scores, the mean is ~22+6p~. Both groups occur, so ~0<p<1~.",
  "This is strictly between 22 and 28. It is 25 only when the groups are equally large. A mean can be fractional.",
  ["It exceeds 22.","It is 25.","It is below 28.","It must be a whole number."]);
ask("When does the shortcut work?","For two non-empty groups with sizes a and b and means u and v, which conditions each guarantee that the midpoint of the means is the combined mean? Select all that apply.",
  lever,start(6,2,1),"Equal sizes|Equal means","Clear the denominator in the proposed equality.",
  "Equating ~(au+bv)/(a+b)~ with ~(u+v)/2~ gives ~2au+2bv=(a+b)(u+v)~.",
  "This reduces to ~(a-b)(u-v)=0~. Equal sizes or equal means suffice. Equal SDs and equal totals alone impose neither condition.",
  ["Equal sizes","Equal SDs","Equal means","Equal group totals"]);

section("Work back from a target",undefined,10,[6,7,8,10],
  "For a specified combined mean m, the shortfall below m must balance the excess above it. With ~u<m<v~, write ~a(m-u)=b(v-m)~. Check the size is a positive integer and substitute it back. An exact target may fall between two possible means.",
  ["One more tray","A tray of 12 rolls averages 70 g. The other averages 85 g. To achieve 79 g overall, balance ~12(79-70)=b(85-79)~. This gives 18 rolls. The check is ~(840+1530)/30=79~ g."]);
ask("Choose the second size","Group A has four values of mean 4. Group B has mean 12. How many values must B contain to give a combined mean of 8?",
  target,start(4,1,4),4,"The target is halfway between the means.",
  "The deficit from A is ~4(8-4)=16~. Each item in B contributes an average excess of 4.",
  "The required count is ~16/4=4~. Check ~(16+48)/8=8~.");
ask("An unequal balance","Six observations have mean 6. A second group has mean 14. Find the number in the second group needed for an overall mean of 11.",
  target,start(10,2,5),10,"Keep the unknown count in the denominator.",
  "For b extra observations, ~36+14b=11(6+b)~. Thus ~3b=30~.",
  "So ~b=10~. The total 176 divided by 16 gives 11.");
ask("Solve for both sizes","Twenty readings fall into two groups with means 8 and 16. The overall mean is 12.8. Give the sizes of the lower-mean and higher-mean groups in that order.",
  lever,start(12,3,4),[8,12],"Use 20 minus the size of one group for the other.",
  "If b readings come from the higher group, ~8(20-b)+16b=20(12.8)=256~.",
  "Then ~8b=96~ and ~b=12~. The lower group has ~20-12=8~ readings.","ordered");
ask("Could a display be exact?","A set of four readings has mean 4. A non-empty second set has mean 12. Which verdict follows if the reported combined mean of 7 is claimed to be exact?",
  target,start(2,1,3),"No integer size works.","Compare the whole counts on either side of the solution.",
  "Balance ~4(7-4)=b(12-7)~. This gives ~b=12/5~.",
  "Two extra readings give ~40/6<7~ and three give ~52/7>7~. A fractional count cannot be rounded to meet the exact target.",
  ["Two more readings work.","Three more readings work.","No integer size works."]);
ask("Recover the other average","A museum recorded a mean of 14 visitors per hour across 12 hours. The first eight hours averaged 11. Find the mean for the remaining hours.",
  target,start(4,3,3),20,"Remove the first eight hours from both totals.",
  "The total number of visits is ~12(14)=168~. The first eight hours account for ~8(11)=88~.",
  "The remaining hours have ~168-88=80~ visits in four hours, giving a mean of 20.");

section("Restore the second moment",undefined,12,[11,12,13,14],
  "Use population SD throughout. Write ~S=\\sum x~ and ~T=\\sum x^2~. Since ~\\sigma^2=T/n-\\bar x^2~, a summary gives ~S=n\\bar x~ and ~T=n(\\sigma^2+\\bar x^2)~. Add the counts, the sums and the square-sums separately. The combined SD is ~\\sqrt{T/n-(S/n)^2}~.",
  ["A summary in reverse","Ten measurements have mean 7 and SD 3. Then ~S=70~ and ~T=10(9+49)=580~. Six more have sum 42 and square-sum 310. The combined mean is ~112/16=7~ and the variance is ~890/16-49=6.625~."]);
ask("Reconstruct a pair of totals","A batch of four pieces has mean mass 4 g and SD 1 g. Enter the sum of masses in grams and the sum of squared masses in square grams, in order.",
  stack,start(2,1,1),[16,68],"Square the SD before adding it to the squared mean.",
  "The first total is ~4(4)=16~.",
  "The mean square is ~1^2+4^2=17~. Multiply by four to obtain 68. Squaring the sum would give 256.","ordered");
ask("Pool the square-sums","Batch A has four readings of mean 4 and SD 1. Batch B has six readings of mean 12 and SD 2. Give the combined sum and square-sum in that order.",
  stack,start(2,1,1),[88,956],"Recover both moments in each batch.",
  "The sums are 16 and 72, so ~S=88~. The square-sums are ~4(1+16)=68~ and ~6(4+144)=888~.",
  "The pooled square-sum is ~68+888=956~. The groups contain different readings, so no cross-products enter.","ordered");
ask("From totals to spread","For ten readings made by pooling two batches, the sum is 88 and the square-sum is 956. Find the population variance.",
  stack,start(2,1,0),18.16,"Subtract the square of the overall mean.",
  "The mean square is ~956/10=95.6~. The overall mean is ~88/10=8.8~.",
  "The variance is ~95.6-8.8^2=95.6-77.44=18.16~. Keep it in squared units.");
ask("The same centre","Group A has size 5, mean 20 and SD 1. Group B has size 3, mean 20 and SD 3. Find the combined SD.",
  stack,start(3,2,1),2,"An equal centre allows you to average variances by count.",
  "Both group means equal the combined mean 20. The total squared distance from 20 is ~5(1^2)+3(3^2)=32~.",
  "The combined variance is ~32/8=4~. The SD is ~\\sqrt4=2~.");
ask("Remove a known group","Twelve temperatures have sum 120 and square-sum 1344. Six of them have mean 8 and SD 2. Find the mean and variance of the other six, in order.",
  stack,start(2,2,1),[12,12],"Subtract compatible totals before dividing.",
  "The known six have sum ~6(8)=48~ and square-sum ~6(64+4)=408~. This leaves sum 72 and square-sum 936.",
  "The remaining mean is ~72/6=12~. The variance is ~936/6-12^2=156-144=12~.","ordered");

section("Move the centres apart",undefined,10,[16,17,20],
  "Think of each value as a deviation from its own group mean plus that mean's distance, with sign, from the combined mean. When squared and added, the cross-terms vanish because deviations in each group sum to zero. Thus the pooled variance is the weighted average of group variances plus ~ab(u-v)^2/(a+b)^2~.",
  ["Two constant speeds","One sensor records 30 three times and another records 38 three times. Both SDs are zero. The mean is 34 and all six deviations have magnitude 4. The pooled SD is 4, due entirely to the different centres."]);
ask("Identify both contributions","Two groups of six readings each have means 6 and 14. Each SD is 2. Give the within-group and between-group contributions to pooled variance, in that order.",
  split,start(8,2,2),[4,16],"The combined mean is 10. Compare each centre with 10.",
  "Each group variance is 4, so the weighted within contribution is 4.",
  "Each centre lies four units from 10. The weighted mean of those squared distances is 16. Together they give variance 20.","ordered");
ask("A spread from constants","Each of four lengths is 4 cm. Each of six others is 14 cm. Find the variance of all ten lengths in square centimetres.",
  split,start(10,1,0),24,"Both within-group variances vanish.",
  "The combined mean is ~(16+84)/10=10~ cm.",
  "The squared deviations give ~[4(6^2)+6(4^2)]/10=240/10=24~ square centimetres.");
ask("A wider gap","Two equal-sized groups retain their individual SDs. Their means move from 4 units apart to 10 units apart. By how much does the pooled variance increase?",
  split,start(10,2,3),21,"For equal sizes the between term is a quarter of the squared gap.",
  "The within term stays fixed. The between contribution rises from ~4^2/4=4~ to ~10^2/4=25~.",
  "The variance increases by ~25-4=21~.");
ask("Find the separation","Two groups of equal size each have SD 3. Their pooled SD is 5. Find the positive difference between the group means.",
  split,start(8,2,3),8,"Subtract variances and recover the gap from its square.",
  "The total variance is 25 and the within contribution is 9. This leaves 16 between centres.",
  "For equal sizes the gap d satisfies ~d^2/4=16~. The required distance is ~d=8~.");
ask("Predict before sliding","Two groups keep their sizes and their SDs. Both means rise by 5. Select every quantity that is unchanged.",
  split,start(4,1,2),"Gap between the means|Combined variance|Combined SD","Consider the two contributions separately.",
  "The difference between the means is unchanged. Both terms in the variance therefore stay fixed, as does its square root.",
  "The combined mean itself rises by 5. The total rises by five times the total count.",
  ["Combined mean","Gap between the means","Combined variance","Combined SD","Combined sum"]);

section("Put both groups on one scale",undefined,12,[21,22,24,26],
  "If ~y=x-d~, then ~\\sum x=\\sum y+nd~ and ~\\sum x^2=\\sum y^2+2d\\sum y+nd^2~. Each group may use a different origin d. Restore each group in the same units. With a change of units by factor k, sums scale by k and square-sums by ~k^2~.",
  ["Two different zero marks","Three measurements coded as ~x-40~ have coded total 6. Two coded as ~x-50~ total −4 in code. The original sums are ~6+120=126~ and ~-4+100=96~. The overall mean is ~222/5=44.4~."]);
ask("A negative code","Six readings are coded as ~y=x-15~ with coded total −18. Find the original total.",
  coded,start(15,1,0),72,"Add 15 once for every reading.",
  "Reverse the code to obtain ~x=y+15~.",
  "So ~\\sum x=-18+6(15)=72~. The original mean 12 is below the coding origin.");
ask("Decode squared values","Six measurements have ~\\sum(x-15)=-18~ and ~\\sum(x-15)^2=78~. Calculate the original square-sum.",
  coded,start(15,1,1),888,"Expand the square of the code plus 15.",
  "With ~y=x-15~, we have ~x^2=y^2+30y+225~.",
  "Sum this identity to obtain ~78+30(-18)+6(225)=888~. The middle term is negative.");
ask("Join two lists of readings","Four readings coded by subtracting 3 give coded sum 4. Six others coded by subtracting 15 give coded sum −18. Find the combined mean in original units.",
  coded,start(15,1,0),8.8,"Each origin belongs to its own group.",
  "The two original sums are ~4+4(3)=16~ and ~-18+6(15)=72~.",
  "The weighted mean is ~(16+72)/(4+6)=8.8~. Adding the codes first would lose the separate corrections.");
ask("Keep track of units","A sensor recording metres has sum 7 and square-sum 19. A second recording centimetres has sum 600 and square-sum 126000. Give the combined sum in metres and square-sum in square metres, in order.",
  coded,start(10,2,1),[13,31.6],"The conversion factor for the second moment is squared.",
  "The second sum becomes ~600/100=6~ m. The square-sum becomes ~126000/10000=12.6~ square metres.",
  "Combine matching totals to get ~7+6=13~ and ~19+12.6=31.6~.","ordered");
ask("Move only the zero","Six readings have mean 14 and SD 2. What are the coded total and coded square-sum, in order, when the origin is moved to 14 and the code is ~x-14~?",
  coded,start(14,2,1),[0,24],"With the mean as origin the codes are deviations.",
  "The deviations sum to zero because ~\\sum x=6(14)~.",
  "The mean squared deviation is the variance 4. Its total is ~6(4)=24~.","ordered");
ask("Recover a missing moment","A set of four values coded as ~x-10~ has coded sum 8 and coded square-sum 36. Six other observations in original units have sum 72 and square-sum 900. Find the pooled variance.",
  coded,start(10,1,1),5.6,"The first four have mean 12. Check the second group mean too.",
  "The first set has sum ~8+40=48~ and square-sum ~36+20(8)+400=596~. The combined totals are therefore 120 and 1496.",
  "The overall variance is ~1496/10-(120/10)^2=149.6-144=5.6~.");
ask("Audit a proposed calculation","Two groups use codes ~x-8~ and ~x-13~ respectively. Which method always gives the correct pooled variance?",
  coded,start(13,3,1),"Decode both groups to x, then pool the totals.","Test the method with groups constant at their respective origins.",
  "The codes would all be zero in that test, hiding a real gap between the original groups. Both SDs would also be zero.",
  "Restoring both original sums and square-sums retains the gap. Pooling the original moments then gives the correct variance.",
  ["Pool the codes directly.","Average the group SDs and square the result.","Decode both groups to x, then pool the totals."]);

section("Check the complete argument",undefined,7,[28,29,30],
  "Before accepting a result, check that the unit is common, the total count is correct and the combined mean is feasible. Compare the variance with the weighted within contribution. A lower value signals a mistake.",
  ["A quick rejection","Two equally large groups have means 5 and 11. The between term is ~6^2/4=9~ even before allowing for variation inside either group. A claimed pooled SD of 2 would give variance 4, which is impossible."]);
ask("A target and a spread","Four sensors average 4 and have SD 2. A second set averages 12 with SD 2. The combined mean is 10. Give the size of the second set and the combined variance in order.",
  target,start(12,1,6),[12,16],"Balance the shortfall, then add the spread between the centres.",
  "The first four have total deficit ~4(10-4)=24~. Each reading from the second set adds 2 on average, so its size is 12.",
  "The within contribution is 4. The between contribution is ~[4(6^2)+12(2^2)]/16=12~. The variance is 16.","ordered");
ask("Find the least possible SD","Six readings have mean 6 and six have mean 16. No other information is available. Find the least possible combined SD.",
  split,start(10,2,0),5,"The within contribution can be zero.",
  "The combined mean is 11. The between contribution is ~10^2/4=25~. Within-group variances cannot be negative.",
  "Each group can be constant at its own mean, giving variance 25 and SD 5. Thus the bound is attainable.");
ask("Final calibration","Six masses coded as ~x-5~ have coded sum 6 and coded square-sum 30. Six others coded as ~x-14~ have coded sum 0 and coded square-sum 24. Give the combined mean and variance of the original masses in order.",
  coded,start(14,2,1),[10,20],"Find each original sum and square-sum separately.",
  "The first group gives ~S=6+30=36~ and ~T=30+10(6)+150=240~. The second gives ~S=84~ and ~T=24+1176=1200~.",
  "The mean is ~120/12=10~. The variance is ~1440/12-10^2=20~. This also equals the within term 4 plus the between term 16.","ordered");

export const s1CombiningDeck=assemble(advancedLessons.find(l=>l.id==="s1Combining")!,groups,cards,{model:lever,seed:start(8,1,4)},{
  hook:"Two machines make parts with the same SD. Why can mixing their output make the measured SD larger?",
  objective:"Combine two sets using compatible sums and square-sums, find missing sizes and explain the contribution from the gap between means.",
  success:"I can verify a target mean, restore coded moments and explain why the average of two SDs can be misleading.",
  codes:"9709 S1 · 5.1 Representation of data · Combining two data sets",
  homework:"Five readings have mean 7 and SD 2. A second group has mean 15 and SD 2. Find its size if the pooled mean is 13. Find the pooled variance. Check the variance again by coding every reading as x minus 13 and computing the total squared deviation.",
  examples,notes:[
    ["Weight","Multiply each group mean by its count. Divide the sum of these totals by the full count."],
    ["Target","Balance total excess and deficit, then require a positive integer count."],
    ["Second moment","Each group contributes ~n(\\sigma^2+\\bar x^2)~ to the square-sum."],
    ["Between groups","Separated centres add variation even when both groups are constant."],
    ["Common scale","Undo each coding rule first. A change of unit scales squared readings by the square of the conversion factor."]
  ]
});
