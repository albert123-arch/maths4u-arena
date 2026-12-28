import {advancedLessons} from "./public-advanced-lessons";
import type {S1PooledVariationModel} from "./public-s1-pooled-variation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1PooledVariationModel>();
const edit="s1EditLedger",pool="s1PoolCodes",unpool="s1Unpool",steady="s1SteadySD",moving="s1MovingPair";
const start=(...v:number[])=>[...v,0];


section("Make each edit once",undefined,10,[1,2,4],
  "Store the count n, sum S and square-sum T. Replacing r by t changes the totals by ~0,t-r,t^2-r^2~. Inserting t adds ~1,t,t^2~ and deleting it reverses those changes. Complete all the edits before computing the population variance ~T/n-(S/n)^2~.",
  ["A correction followed by a removal","The list 4, 5, 6, 8, 10 has sum 33 and square-sum 241. Correct 10 to 7, giving totals 30 and 190. Remove the reading 5, giving four values with sum 25 and square-sum 165. The variance is ~165/4-(25/4)^2=35/16~."]);
ask("Replace the wrong mass","Masses of 3, 5, 7, 9 and 12 g are logged. The final mass was actually 6 g. Give the corrected sum and square-sum in order, using grams.",
  edit,start(6,1,0),[30,200],"Subtract the recorded contribution before inserting the correct one.",
  "The original sum is 36 and the square-sum is ~9+25+49+81+144=308~.",
  "The new totals are ~36-12+6=30~ and ~308-144+36=200~. The count is still five.","ordered");
ask("Remove a separate record","In 3, 5, 7, 9, 12 correct 12 to 6 and then delete 3. Give the resulting mean and population variance as exact fractions, in that order.",
  edit,start(6,1,1),["27/4","35/16"],"Use the four surviving readings, including the corrected value.",
  "The corrected totals 30 and 200 become 27 and 191. There are four readings, giving mean ~27/4~.",
  "The variance is ~191/4-(27/4)^2=(764-729)/16=35/16~.","ordered");
ask("Insert after the correction","The readings 3, 5, 7, 9, 12 have 12 corrected to 6. An additional reading of 6 now arrives. Find the final variance as a fraction.",
  edit,start(6,1,2),"10/3","Both copies of 6 count.",
  "The five corrected readings have sum 30 and square-sum 200. With the new 6, the totals are 36 and 236 over six readings.",
  "The mean is 6 and the variance is ~236/6-36=20/6=10/3~.");
ask("Correct the signed change","An instrument reading of 12 should have been 8. A technician adds 16 to the old square-sum. What signed amount must be added to the technician's result to obtain the right total?",
  edit,start(8,2,0),-96,"Compare the required change with the change already applied.",
  "The true change is ~8^2-12^2=64-144=-80~.",
  "The technician used +16. The adjustment is ~-80-16=-96~.");
ask("Two records exchanged","A file of eight readings has sum 64 and square-sum 600. Replace 10 by 7 and 4 by 7. Find the new variance.",
  edit,start(7,3,0),8.75,"Check the sum of the two readings separately from their squares.",
  "The pair still totals 14, so the mean remains 8. The new square-sum is ~600-100-16+98=582~.",
  "The variance is ~582/8-8^2=72.75-64=8.75~.");

section("Pool data on a common scale",undefined,11,[6,7,8,10],
  "Restore original units for both groups. From a group of size n, mean m and variance v, recover ~S=nm~ and ~T=n(v+m^2)~. Add the corresponding totals for the two lists. The pooled variance contains the weighted within-group variance plus a contribution from the separation of the group means.",
  ["A mix of scales","Three lengths average 40 cm with SD 2 cm. Two others average 0.50 m with SD 0.01 m. In centimetres the latter mean and SD are 50 and 1. The combined sum is 220 and the square-sum is ~3(1604)+2(2501)=9814~. The variance is ~9814/5-44^2=26.8~ square centimetres."]);
ask("Restore both batches","A uses ~x=6+u~ with codes −2, 0, 0, 2. B uses ~x=12+2w~ with codes −1, 1. Enter the pooled sum and pooled square-sum in order.",
  pool,start(12,1,0),[48,448],"Decode the lists directly before pooling.",
  "A gives 4, 6, 6, 8 with sum 24 and square-sum 152. B gives 10, 14 with sum 24 and square-sum 296.",
  "The pooled sum is ~24+24=48~ and the square-sum is ~152+296=448~.","ordered");
ask("Interpret the pooled spread","Two disjoint batches together contain six readings with total 48 and square-sum 448. Give the combined mean and exact variance in order.",
  pool,start(12,1,1),[8,"32/3"],"Subtract the square of the overall mean.",
  "The combined mean is ~48/6=8~.",
  "The population variance is ~448/6-64=(448-384)/6=32/3~. The denominator counts all six readings.","ordered");
ask("How much comes from the gap?","Four observations have mean 6 and variance 2. Two others have mean 12 and variance 4. Give the within-group and between-group contributions to pooled variance in order.",
  pool,start(12,1,0),["8/3",8],"Weight both components by the group sizes.",
  "The within part is ~[4(2)+2(4)]/6=8/3~. The combined mean is 8.",
  "The between part is ~[4(6-8)^2+2(12-8)^2]/6=8~. Together these give ~32/3~.","ordered");
ask("A change of orientation","Four values in A are unchanged. In B the two codes are −1 and 1. The decoding rule for B changes from ~x=9+2w~ to ~x=9-2w~. Which features of the data remain fixed? Select all that apply.",
  pool,start(9,2,1),"Mean|Variance|Range|Median","Compare the two decoded lists as unordered collections.",
  "The first rule gives 7, 11 and the second gives 11, 7. The same two observations remain.",
  "The pooled mean, variance, range and median stay fixed. The value for code 1 changes from 11 to 7.",
  ["Mean","Variance","Range","Median","Value assigned to code 1 in B"]);
ask("Centres coincide","Four observations have mean 8 and variance 2. Two further observations have mean 8 and variance 4. Find the exact pooled variance.",
  pool,start(8,2,0),"8/3","The common centre removes the between-group term.",
  "The total squared deviation from 8 is ~4(2)+2(4)=16~.",
  "The pooled variance is ~16/6=8/3~. The two group variances have different weights.");

section("Recover the second group",undefined,10,[11,12,13,15],
  "Subtract a known group's count, sum and square-sum from the full totals. The remaining count must be positive for its mean to exist. Check the residual square-sum against its lower bound. An implied negative variance signals inconsistent data.",
  ["The other shift","Ten readings have mean 9 and variance 7. Four belong to a group with mean 6 and variance 1. The remaining totals are ~90-24=66~ and ~10(88)-4(37)=732~. The remaining six have mean 11 and variance ~732/6-121=1~."]);
ask("A constant remainder","Eight readings have mean 10 and variance 11. Four of them have mean 7 and variance 4. Find the mean and variance of the other four in order.",
  unpool,start(7,2,0),[13,0],"Compute both remaining totals. Equality in the square-sum bound is possible.",
  "The totals are ~S=80~ and ~T=8(111)=888~. Group A uses 28 and ~4(53)=212~. Group B has 52 and 676.",
  "Its mean is ~52/4=13~ and variance is ~676/4-13^2=0~. All four equal 13.","ordered");
ask("Recover a non-zero spread","Eight readings have mean 10 and variance 11. Four of them have mean 8 and SD 2. Give the missing group's mean and variance in order.",
  unpool,start(8,2,0),[12,10],"The stated 2 is an SD. Restore the variance first.",
  "A contributes sum 32 and square-sum ~4(64+4)=272~. The remaining totals are 48 and ~888-272=616~.",
  "The mean is 12 and the variance is ~616/4-144=10~.","ordered");
ask("Find the impossible claim","Two groups of four have pooled mean 10 and variance 3. Group A has mean 8 and variance 4. Which statement is correct?",
  unpool,start(8,1,0),"The reported summaries are inconsistent.","A negative variance cannot describe real observations.",
  "The pooled sum is 80 and the square-sum is ~8(103)=824~. The remaining totals are 48 and ~824-272=552~.",
  "The implied variance is ~552/4-12^2=-6~. No group of real readings can have that variance.",
  ["Group B has SD 6.","Group B has variance 6.","The reported summaries are inconsistent."]);
ask("Work with different counts","Twelve observations have sum 96 and square-sum 876. Remove a group of four with mean 5 and variance 2. Find the variance of the other eight.",
  unpool,start(7,3,0),5.75,"Remove four observations and both of their totals.",
  "The known group has sum 20 and square-sum ~4(25+2)=108~. The remaining eight have sum 76 and square-sum 768.",
  "The mean is 9.5. The variance is ~768/8-9.5^2=96-90.25=5.75~.");
ask("Constrain the hidden mean","Two groups of four have combined mean 10 and variance 11. A has variance 4 and unknown mean m. Give the least and greatest possible values of m in order.",
  unpool,start(13,2,0),[7,13],"Require a non-negative variance for B.",
  "B has mean ~20-m~. The combined variance is ~11=(4+v_B)/2+(m-10)^2~.",
  "Since ~v_B\\ge0~, the squared distance from 10 is at most 9. Thus ~7\\le m\\le13~. Either endpoint gives constant B.","ordered");

section("Add a reading without changing SD",undefined,10,[16,17,19],
  "For n readings of mean m and variance v, a new observation z gives mean ~(nm+z)/(n+1)~. Insert that mean and the new square-sum into the variance formula. The result is ~nv/(n+1)+n(z-m)^2/(n+1)^2~. To keep the same SD, equate this to v and solve ~n(z-m)^2=(n+1)v~.",
  ["Two preserving readings","Five readings have mean 12 and variance 30. To preserve the SD, solve ~5(z-12)^2=6(30)~. The squared distance is 36, so z is 6 or 18. Either gives new variance ~25+5(36)/36=30~."]);
ask("Find both additions","Three observations have mean 10 and variance 12. Give both possible added values that keep the SD unchanged, in increasing order.",
  steady,start(6,1,0),[6,14],"Find the distance from the old mean, then use both signs.",
  "The condition is ~3(z-10)^2=4(12)~. Thus ~(z-10)^2=16~.",
  "The distance is 4. Adding 6 or 14 gives variance ~9+3(16)/16=12~.","ordered");
ask("A reading above the mean","Four measurements have mean 10 and variance 20. Find the value above 10 that can be added without changing the variance.",
  steady,start(15,2,1),15,"The upper branch is required.",
  "Solve ~4(z-10)^2=5(20)~. The two roots are 5 and 15.",
  "Only 15 exceeds 10. The variance check is ~16+4(25)/25=20~.");
ask("When does SD fall?","An integer z is added to three observations of mean 10 and variance 12. How many integer choices reduce the SD strictly?",
  steady,start(10,1,1),7,"Stay strictly between the two equal-spread cases.",
  "The new variance is ~9+3(z-10)^2/16~. For it to be below 12, require ~(z-10)^2<16~.",
  "This gives ~6<z<14~. Integers 7 through 13 give seven choices.");
ask("Equal values to begin with","Eight readings have mean 10 and SD zero. Which extra value leaves the SD unchanged?",
  steady,start(10,3,0),10,"An SD of zero forces all readings to agree.",
  "The original list contains eight tens. The extra term in the variance is ~8(z-10)^2/81~.",
  "It vanishes only for ~z=10~. Both signs of the zero distance give one answer.");
ask("Add a central reading","Four readings of mean 10 and variance 20 are joined by a reading of 10. Enter the new variance and SD in order.",
  steady,start(10,2,1),[16,4],"The old centred total stays fixed while its divisor changes.",
  "The mean stays 10 and the squared deviations still total ~4(20)=80~.",
  "The variance is ~80/5=16~ and the SD is ~\\sqrt{16}=4~.","ordered");

section("Move two readings symmetrically",undefined,12,[21,22,24,26],
  "Two readings at ~m-d~ and ~m+d~ move outwards by t, with ~d,t\\ge0~. Their sum is unchanged. The centred total rises by ~2(d+t)^2-2d^2=4dt+2t^2~. Divide this increase by the full count. For an SD limit, square the non-negative limit and include only allowed values of t.",
  ["An outward adjustment","A list of ten has mean 20 and variance 6. Move 17 and 23 to 15 and 25. The mean remains 20. The two squared deviations rise from 18 to 50. The variance increases by ~32/10=3.2~ to 9.2."]);
ask("Move one of each pair","The four values are 11, 11, 13, 13. One 11 becomes 8 and one 13 becomes 16. Give the new mean and variance in order.",
  moving,start(3,1,3),[12,8.5],"Only two of the four values move.",
  "The new sum is ~8+11+13+16=48~, so the mean stays 12.",
  "The squared deviations total ~16+1+1+16=34~. The variance is ~34/4=8.5~.","ordered");
ask("Compare old and new variances","In the list 10, 9, 15, 14 the pair 10 and 14 moves to 8 and 16. Find the increase in population variance.",
  moving,start(2,2,4),6,"The original pair lies two units either side of 12.",
  "Their squared contribution changes from ~2(2^2)=8~ to ~2(4^2)=32~.",
  "The other two contributions and the mean stay fixed. Divide the increase 24 by 4 to get 6.");
ask("Respect a whole-number limit","The data are 9, 8, 16, 15. Replace 9 by ~9-t~ and 15 by ~15+t~, with t a non-negative integer. What is the largest t that keeps the SD at most 5?",
  moving,start(2,3,5),2,"Square the SD bound and keep the largest admissible integer.",
  "The mean stays 12. The variance is ~[(3+t)^2+16]/2~. Requiring it to be at most 25 gives ~(3+t)^2\\le34~.",
  "At ~t=2~ the square is 25. At ~t=3~ it is 36. The greatest allowed integer is 2.");
ask("An inclusive boundary","Start from 11, 11, 13, 13. One matched pair moves outwards by a real amount t. Find the greatest allowed t if the SD must not exceed 5.",
  moving,start(6,1,5),6,"The untouched pair still contributes two squared deviations of 1.",
  "The new variance is ~[(1+t)^2+1]/2~. Thus ~(1+t)^2\\le49~.",
  "Since ~t\\ge0~, the bound is ~t\\le6~. At 6 the SD equals 5, so the endpoint is included.");
ask("A strict boundary","In 11, 11, 13, 13 one lower and one upper reading move outwards by the same non-negative integer t. How many choices keep the SD strictly below 5?",
  moving,start(5,1,5),6,"Include zero movement but exclude equality with the SD limit.",
  "The inequality is ~[(1+t)^2+1]/2<25~, yielding ~0\\le t<6~.",
  "The permitted integers are 0, 1, 2, 3, 4 and 5. There are six choices.");
ask("Find the distance moved","A list of eight has variance 7. Two readings initially two units either side of the mean are moved equally outwards. The new variance is 10. Find the distance each moved.",
  moving,start(2,2,4),2,"Recover the increase in the centred total before solving for t.",
  "The increase is ~8(10-7)=24~. Thus ~2(2+t)^2-8=24~.",
  "This gives ~(2+t)^2=16~. Outward motion requires ~2+t=4~, so ~t=2~.");
ask("Which properties survive?","In a non-constant sample, a symmetric pair at positive distance from the mean moves strictly outwards by equal amounts. Select every statement that must hold.",
  moving,start(4,3,6),"The mean stays fixed.|The variance increases.","The changes cancel in the first moment and reinforce in the centred square-total.",
  "The count and sum stay fixed. Both adjusted squared deviations increase, so the variance and SD increase.",
  "If two other readings remain the extremes, the range need not change. For example, keep 0 and 20 fixed and move 9 and 11 to 8 and 12.",
  ["The mean stays fixed.","The variance increases.","The range increases.","The SD stays fixed."]);

section("Audit the result",undefined,7,[28,29,30],
  "Use a second route whenever possible. Compare decoded totals with the within and between contributions. Reinsert any recovered group and check the pooled figures. For a changed sample check both the mean and the new count.",
  ["Check a pooled result","Two groups of equal size have means 6 and 10 and variances 1 and 9. The overall mean is 8. The within part is 5, and the squared distances of the group means from 8 add a between part of 4. The pooled SD is therefore 3."]);
ask("Correct, then append","The list 2, 4, 4, 8, 12 is corrected by changing 12 to 6. A separate 6 is then added. Give the final sum, square-sum and exact variance in order.",
  edit,start(6,2,2),[30,172,"11/3"],"There are six readings after both edits.",
  "The final readings are 2, 4, 4, 8, 6, 6. The sum is 30 and the square-sum is ~4+16+16+64+36+36=172~.",
  "The mean is 5. The variance is ~172/6-25=11/3~.","ordered");
ask("Recover a whole group","Eight readings have mean 10 and variance 18. Four of them have mean 6 and variance 4. Give the sum, square-sum and variance of the remaining four, in order.",
  unpool,start(6,3,0),[56,784,0],"Subtract the known group's two totals from the combined figures.",
  "The combined totals are ~80~ and ~8(118)=944~. The known group contributes ~24~ and ~4(40)=160~.",
  "The remainder has sum 56, square-sum 784 and mean 14. Its variance is ~784/4-196=0~.","ordered");
ask("Preserve SD and lower the mean","Four readings have mean 10 and variance 20. Add a single observation so that the SD stays fixed and the mean decreases. Give the observation and the new mean in order.",
  steady,start(5,2,1),[5,9],"Find both preserving values and use the direction of the mean change.",
  "The distance condition is ~4(z-10)^2=100~, giving 5 or 15. Only 5 lowers the mean.",
  "The new sum is ~4(10)+5=45~ over five observations. The mean is 9 and the variance is still 20.","ordered");

export const s1PooledVariationDeck=assemble(advancedLessons.find(l=>l.id==="s1PooledVariation")!,groups,cards,{model:steady,seed:start(6,1,1)},{
  hook:"Can adding a reading below the mean leave the standard deviation exactly as it was?",
  objective:"Update altered records, combine and separate two data sets, and solve for changes that preserve or limit spread.",
  success:"I can check both moment totals, identify an impossible group and justify every boundary and sign.",
  codes:"9709 S1 · 5.1 Representation of data · Pooled and changed observations",
  homework:"A batch of four has mean 8 and variance 5. A second batch of six has mean 13 and variance 10. Find the combined mean and variance. Recover the second summary by subtraction. Separately, a list of five has mean 20 and variance 30. Find every extra reading that preserves its SD.",
  examples,notes:[
    ["Edit","A replacement changes two sums. Insertions and deletions also change the count."],
    ["Pool","Use matching units and retain the between-group contribution."],
    ["Separate","Remove counts, sums and square-sums. Reject a negative implied variance."],
    ["Add one","An unchanged SD requires ~n(z-m)^2=(n+1)v~."],
    ["Move a pair","The variance rises by ~(4dt+2t^2)/n~ for a symmetric outward move."]
  ]
});
