import {advancedLessons} from "./public-advanced-lessons";
import type {S1ReconstructionModel} from "./public-s1-reconstruction-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1ReconstructionModel>();
const bound="s1MomentBound",branches="s1MeanBranches",counts="s1CountRoots",lost="s1LostOrigin",witness="s1MomentWitness";
const start=(...v:number[])=>[...v,0];


section("Test a proposed summary",undefined,9,[1,2,4],
  "Write ~S=\\sum x~, ~T=\\sum x^2~ and ~v=\\sigma^2~ for the population variance of n readings. Since the centred square-total is ~T-S^2/n~, every real sample satisfies ~nT\\ge S^2~. Equality forces each deviation to be zero. Compute this test before taking a square root.",
  ["Is the total high enough?","Five readings have sum 20. Their least possible square-sum is ~20^2/5=80~. The list 4, 4, 4, 4, 4 attains it. A claimed square-sum of 78 would give a centred total of −2, so it cannot be correct."]);
ask("Least square-sum","Four real readings have sum 6. Give the least possible square-sum and the common reading when it is attained, in order.",
  bound,start(9,1,4),[9,1.5],"The least square-sum occurs when all the readings agree.",
  "The bound is ~T\\ge6^2/4=9~.",
  "At equality the mean ~6/4=1.5~ is every reading. The check is ~4(1.5)^2=9~.","ordered");
ask("Feasible readings","A report gives four real readings with sum 8. Which proposed square-sums could be correct? Select all that apply.",
  bound,start(16,2,4),"16|18|24","First reject any value below the bound. Then try symmetric pairs around 2.",
  "The minimum is ~8^2/4=16~, attained with four twos.",
  "The lists 1, 2, 2, 3 and 0, 2, 2, 4 give 18 and 24. The proposal 15 is too small.",
  ["15","16","18","24"]);
ask("An exact threshold","Six real measurements have total 10. What is the smallest possible square-sum? Give an exact fraction.",
  bound,start(17,3,6),"50/3","A mean need not be an integer.",
  "The least total is ~10^2/6=100/6=50/3~.",
  "Six copies of ~5/3~ give sum 10 and square-sum ~6(25/9)=50/3~.");
ask("By how much is it short?","Five readings have sum 10. A recorder shows a square-sum of 17. By how much must this square-sum increase at least to describe real values?",
  bound,start(17,3,5),3,"Compare 17 with the minimum for this sum.",
  "For five readings the minimum is ~100/5=20~.",
  "The increase must be at least ~20-17=3~. Five twos show that this correction is enough.");
ask("A negative total","The sum of three readings is −12 and their square-sum is 48. Find the largest reading.",
  bound,start(48,3,3),-4,"Test for equality using the square of the signed sum.",
  "The lower bound is ~(-12)^2/3=48~ and the square-sum equals it.",
  "Every reading equals the mean ~-12/3=-4~. The maximum is therefore −4.");

section("Recover every possible mean",undefined,10,[6,7,8,10],
  "Rearranging the variance gives ~\\bar x^2=T/n-v~. A positive right-hand side permits two signs unless the context excludes one. Zero gives one candidate. A negative right-hand side is impossible. Apply restrictions to the quantity they describe, especially when a coded variable is used.",
  ["Reflect a data set","For four readings with square-sum 40 and variance 1, ~\\bar x^2=10-1=9~. The lists 2, 2, 4, 4 and −2, −2, −4, −4 have means 3 and −3. Both give the stated totals and variance."]);
ask("Both signs survive","Four real observations have square-sum 100 and variance 9. Give all possible means in increasing order.",
  branches,start(9,1,0),[-4,4],"Calculate the square of the mean before choosing a sign.",
  "The mean square is 25, so ~\\bar x^2=25-9=16~.",
  "The means are −4 and 4. The list 1, 1, 7, 7 and its negative demonstrate that both signs work.","ordered");
ask("The measurements are lengths","Four positive lengths have square-sum 80 square metres and population SD 2 m. Find their mean length in metres.",
  branches,start(4,2,1),4,"Square the SD and impose the sign condition on the mean.",
  "The squared mean is ~80/4-2^2=16~.",
  "The negative root cannot be the mean of positive lengths. The mean is 4 m, achieved for instance by 2, 2, 6, 6 m.");
ask("When the branches meet","Four real observations have square-sum 52 and variance 13. How many distinct values can their mean take?",
  branches,start(13,3,0),1,"Consider whether positive and negative zero are distinct.",
  "The squared mean is ~52/4-13=0~.",
  "The only mean is zero. The sample −5, −1, 1, 5 verifies feasibility. There is one distinct mean.");
ask("Require a strictly positive mean","Four readings have square-sum 100. Their variance is 25 and their mean is said to be strictly positive. How many means satisfy every condition?",
  branches,start(25,1,1),0,"Test the boundary against the word strictly.",
  "The moments force ~\\bar x^2=100/4-25=0~.",
  "The candidate zero fails the strict sign test. There are no valid means.");
ask("The sign concerns the code","Four readings have codes ~u=x-30~ with square-sum 52 and variance 4. The original mean is less than 30. What is the original mean?",
  branches,start(4,3,2),27,"Find the coded mean first. A mean below the origin gives negative codes on average.",
  "The coded mean satisfies ~\\bar u^2=52/4-4=9~. Its possible values are −3 and 3.",
  "Only −3 gives a mean below 30. Restore ~\\bar x=30-3=27~.");

section("Treat the count as an unknown",undefined,12,[11,12,13,14],
  "When S, T and v are known, multiply ~v=T/n-S^2/n^2~ by ~n^2~. Solve ~vn^2-Tn+S^2=0~. Keep every positive integer root that describes a possible sample. One reading has variance zero, so a root at 1 needs a separate check. The readings themselves may be real.",
  ["Two counts from one equation","Suppose ~S=12~, ~T=25~ and ~v=1~. Then ~n^2-25n+144=0~, or ~(n-9)(n-16)=0~. Counts 9 and 16 both work. In each case the square-sum exceeds the minimum by exactly n, giving variance 1."]);
ask("Two whole counts","A list of real observations has sum 6, square-sum 13 and variance 1. Give all possible counts in increasing order.",
  counts,start(4,1,1),[4,9],"Clear both denominators and factorise.",
  "The count satisfies ~n^2-13n+36=0~, which is ~(n-4)(n-9)=0~.",
  "Both 4 and 9 are integers greater than one. They give ~13/4-36/16=1~ and ~13/9-36/81=1~. Both allow real samples.","ordered");
ask("An extra condition on the mean","Some non-empty data have sum 4, square-sum 10 and variance 1. The mean is below 1. Find the count.",
  counts,start(8,2,1),8,"Use the mean to filter the two counts.",
  "The count equation is ~n^2-10n+16=(n-2)(n-8)=0~.",
  "For 2 observations the mean would be 2. For 8 the mean is ~4/8=0.5~. Only 8 fits.");
ask("Reject a fractional count","A sample has sum 6, square-sum 17 and variance 2. Find the number of observations.",
  counts,start(4,1,2),4,"The quadratic can have two positive roots without having two valid counts.",
  "The equation ~2n^2-17n+36=0~ factorises as ~(2n-9)(n-4)=0~.",
  "The root ~9/2~ is not an integer. The count 4 gives ~17/4-36/16=2~ as required.");
ask("The exceptional singleton","A collection of real values has sum 3, square-sum 10 and variance 1. Find the only valid count.",
  counts,start(1,3,1),9,"A one-item sample cannot have positive spread.",
  "The count equation is ~n^2-10n+9=(n-1)(n-9)=0~.",
  "One reading with sum 3 must have square-sum 9 and variance zero. Reject 1. For ~n=9~, the variance is ~10/9-9/81=1~.");
ask("A zero variance equation","The sum is 30, the square-sum is 150 and the variance is zero. Give the count and the repeated value in order.",
  counts,start(6,1,0),[6,5],"The quadratic term disappears when v is zero.",
  "The equation becomes ~-150n+900=0~, so ~n=6~.",
  "Every reading equals ~30/6=5~. Six copies of 5 give square-sum 150.","ordered");

section("Recover a hidden origin",undefined,10,[16,17,19],
  "For the unknown origin c, let ~D=\\sum(x-c)~ and ~E=\\sum(x-c)^2~. Then ~D=n(\\bar x-c)~ and ~E=nv+D^2/n~. The first equation fixes the origin when the mean is known. If only the second is available, test both distances and recheck the original data.",
  ["Check a label","For five readings of mean 9 and variance 4 the recorded code sum is −10. Thus ~c=9-(-10)/5=11~. The required square-sum is ~5(4)+100/5=40~. A label showing 38 cannot belong to that same coding."]);
ask("Recover and verify","Four readings have mean 10 and SD 2. Their codes ~x-c~ have sum 8. Give c and the required coded square-sum in order.",
  lost,start(8,1,0),[8,32],"Divide the signed total by four to get the displacement of the mean.",
  "Since ~8=4(10-c)~, the origin is 8.",
  "The square-total about the mean is ~4(2^2)=16~. Add ~4(10-8)^2=16~ to obtain 32.","ordered");
ask("The origin lies above the mean","Four readings have mean 14 and variance 4. The coded sum is −4 and the coded square-sum is 20. Find the origin.",
  lost,start(15,2,0),15,"A negative code sum puts the origin above the mean.",
  "The equation ~-4=4(14-c)~ gives ~c=15~.",
  "Check ~4(4)+4(14-15)^2=20~. Both totals agree.");
ask("Can either origin work?","Four readings have mean 10 and SD 2. The reported codes have sum 8 and square-sum 36. How many real origins satisfy all four summaries?",
  lost,start(8,1,1),0,"Use the signed total to find the only possible origin.",
  "The sum forces ~c=10-8/4=8~.",
  "At 8 the coded square-sum is ~16+4(10-8)^2=32~, which contradicts 36. No origin works.");
ask("A missing sign","Four readings have mean 14 and variance 4. Their squared distances from an unknown real origin total 20. Give all possible origins in increasing order.",
  lost,start(13,2,2),[13,15],"Here there is no signed total to rule out either side.",
  "Solve ~16+4(14-c)^2=20~ to obtain ~(14-c)^2=1~.",
  "Both 13 and 15 are one unit from the mean and give the required total.","ordered");
ask("The best origin is recorded","Four readings have mean 8. Their coded sum at an unknown origin is zero and coded square-sum is 16. Give the origin and population SD in order.",
  lost,start(8,3,0),[8,2],"A zero code sum marks the actual mean.",
  "From ~0=4(8-c)~, the origin is 8.",
  "The square-total is then centred. The variance is ~16/4=4~, giving SD 2.","ordered");

section("Construct a sample or reject it",undefined,12,[21,22,24,26],
  "For ~n\\ge2~ real readings with mean m, start with n copies of m. Replace two by ~m-d~ and ~m+d~. This keeps the sum and raises the square-sum by ~2d^2~. Any non-negative excess can be made this way. Integer or non-negative readings can require additional checks.",
  ["A witness for feasibility","Four real readings must sum to 20 and have square-sum 118. Their mean is 5, and the excess above 100 is 18. Solve ~2d^2=18~ to obtain ~d=3~. The list 2, 5, 5, 8 gives exactly 20 and 118."]);
ask("Build the two outer values","Four readings must sum to 12 and have square-sum 44. Two readings equal the mean. Give the other two in increasing order.",
  witness,start(2,1,3),[1,5],"Begin with four threes and split one pair symmetrically.",
  "The initial square-sum is 36. The excess 8 gives ~2d^2=8~, so ~d=2~.",
  "The outer readings are ~3-2=1~ and ~3+2=5~. The squares give ~1+9+9+25=44~.","ordered");
ask("Construct a negative reading","Five real readings have mean 2 and square-sum 70. Three of them equal 2. Give the smallest and largest readings in order.",
  witness,start(5,2,2),[-3,7],"Real readings may be negative unless a restriction forbids them.",
  "Five twos give square-sum 20. The remaining excess is 50, so ~2d^2=50~ and ~d=5~.",
  "The endpoints are ~2-5=-3~ and ~2+5=7~. The sum is 10 and the square-sum is ~9+12+49=70~.","ordered");
ask("Select a valid list","Six readings have sum 24 and square-sum 114. Which proposed list has both totals?",
  witness,start(3,3,4),"1, 4, 4, 4, 4, 7","The centre is 4 and the excess above equality is 18.",
  "The required symmetric movement is 3. The list 1, 4, 4, 4, 4, 7 sums to 24 and gives ~1+64+49=114~.",
  "Changing the outer pair to 2 and 6 gives only 104. Six fours give 96.",
  ["2, 4, 4, 4, 4, 6","1, 4, 4, 4, 4, 7","4, 4, 4, 4, 4, 4"]);
ask("Real or integer?","Four numbers have sum 7 and square-sum 26. Which verdict is correct? You may use that an integer and its square have the same parity.",
  witness,start(3,1,2),"Possible for real numbers only","Compare the real lower bound and then test parity.",
  "The bound is ~49/4<26~. Starting with four copies of ~7/4~, move two by opposite distances ~\\sqrt{55/8}~ to reach the required square-sum.",
  "For integers the sum and square-sum would have the same parity. Here one is odd and the other even, so integer readings cannot work.",
  ["Impossible even for real numbers","Possible for real numbers only","Possible for integers as well"]);
ask("Require non-negative values","Three non-negative readings have sum 6. Find the greatest possible square-sum.",
  bound,start(36,1,3),36,"Expand the square of their sum and use the signs of the pairwise products.",
  "The square of the sum is the square-sum plus twice the sum of the pairwise products. Those products are non-negative.",
  "Thus ~T\\le6^2=36~. The list 0, 0, 6 attains the bound.");
ask("Check the domain","A pair of real numbers has sum 6 and square-sum 50. How many unordered pairs satisfy this if both readings must be non-negative?",
  bound,start(50,1,2),0,"Compare 50 with the greatest possible square-sum for non-negative data.",
  "For non-negative p and q, ~p^2+q^2\\le(p+q)^2=36~.",
  "The required 50 is larger. The real pair −1 and 7 does give 50 but fails the sign restriction. No allowed pair remains.");
ask("Read the spread from a construction","Start with six copies of 4. Increase one by 3 and reduce another by 3. Give the unchanged sum and new population variance in order.",
  witness,start(3,3,4),[24,3],"The two deviations cancel when added but contribute two squares.",
  "The sum stays ~6(4)=24~, so the mean remains 4.",
  "The centred square-total is ~9+9=18~. The variance is ~18/6=3~.","ordered");

section("Validate the final candidates",undefined,7,[28,29,30],
  "Separate algebraic candidates from valid answers. Check positive integer counts, the exceptional singleton, any sign or domain restrictions and both moment equations. If feasibility is in doubt, construct a sample or prove a bound.",
  ["Keep the admissible branch","If four observations have square-sum 68, variance 1 and negative mean, the mean is −4 because ~68/4-1=16~. The sample −5, −5, −3, −3 verifies the sign and both moments."]);
ask("Filter by sample size","A sample has sum 6, square-sum 13 and variance 1. The count exceeds 5. Give the count and the exact mean in order.",
  counts,start(9,1,1),[9,"2/3"],"Keep both roots until the inequality is applied.",
  "The equation ~n^2-13n+36=0~ gives 4 or 9. Only 9 exceeds 5.",
  "The mean is ~6/9=2/3~. The variance check is ~13/9-4/9=1~.","ordered");
ask("Two possible totals","Four real readings have square-sum 80 and variance 4. Give the two possible signed sums in increasing order.",
  branches,start(4,2,0),[-16,16],"Turn each possible mean into a sum.",
  "The squared mean is ~80/4-4=16~. The means are −4 and 4.",
  "Multiply each by 4. The sums are −16 and 16. The data 2, 2, 6, 6 and their negatives realise them.","ordered");
ask("Verify a coded record","A sample of four has mean 14 and SD 2. Its square-total about c is 20 and its sum of codes ~x-c~ is positive. Give c and the code sum in order.",
  lost,start(13,2,3),[13,4],"First locate both origins. Then apply the sign.",
  "The equation ~16+4(14-c)^2=20~ gives origins 13 and 15.",
  "A positive total requires ~c<14~. Choose 13. Then ~4(14-13)=4~.","ordered");

export const s1ReconstructionDeck=assemble(advancedLessons.find(l=>l.id==="s1Reconstruction")!,groups,cards,{model:counts,seed:start(4,1,1)},{
  hook:"Can a report with a fixed sum, square-sum and variance still leave the sample size uncertain?",
  objective:"Recover counts, means and coding origins, test all branches and justify whether real observations can fit a summary.",
  success:"I can reject an algebraic root for a stated reason and demonstrate when two different answers are both feasible.",
  codes:"9709 S1 · 5.1 Representation of data · Reverse moments",
  homework:"For a real sample with sum 8, square-sum 20 and variance 1 find all possible counts. For four readings with mean 3 and variance 2 find both origins giving a coded square-sum of 24. Construct five real readings of mean 4 and square-sum 98 using three copies of the mean.",
  examples,notes:[
    ["Bound","The square-sum cannot fall below the squared sum divided by the count."],
    ["Signs","A squared mean can hide two signs. Apply conditions to the correct variable."],
    ["Counts","Solve the quadratic and retain positive integer counts compatible with the spread."],
    ["Origin","The signed total and the square-sum must refer to the same origin."],
    ["Witness","Move two values equally far in opposite directions to create the requested excess."]
  ]
});
