import {advancedLessons} from "./public-advanced-lessons";
import type {FSNonparamRankSumModel} from "./public-fs-wilcoxon-rank-sum-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSNonparamRankSumModel>();
const pool="fsOneOrder",reverse="fsReverseRanks",small="fsSmallB",tails="fsPoolSides",equal="fsEqualGroups";
const start=(...v:number[])=>[...v,0];

section("Create one order for two independent samples",undefined,10,[1,2,4],
  "Two groups of unrelated individuals supply observations. Test ~H_0~ that their population distributions are identical. Assume independent random samples, independence within each sample and continuous symmetric populations with no tied readings. A difference in location can be interpreted as a difference of medians when the shapes and spreads match.",
  ["Order ten curing times","Batch A gives 8, 12, 19 and 15.5 minutes. Batch B gives 10, 14, 17, 21, 24 and 27 minutes. In ascending order the labels are A, B, A, B, A, B, A, B, B, B. Thus A takes ranks 1, 3, 5 and 7. Its sum is 16, leaving ~55-16=39~ for B."]);
ask("Choose a design for pooling","An engineer samples four tiles from line A and six unrelated tiles from line B. Curing times are continuous with symmetric distributions and no ties. Which test compares the two independent populations using ranks?",
  pool,start(3,0),"Wilcoxon rank-sum test","Identify whether each tile has a partner.",
  "Each tile is measured once. There is no natural subtraction between rows.",
  "Pool the ten times and use a two-sample rank-sum test.",
  ["Single-sample sign test","Wilcoxon rank-sum test","Paired sign test","Matched-pairs signed-rank test"]);
ask("Read an individual position","The curing times are A = 8, 12, 19, 15.5 and B = 10, 14, 17, 21, 24, 27. Give the pooled ascending rank of 15.5.",
  pool,start(3,0),5,"Count smaller observations from both lines.",
  "The values below 15.5 are 8, 10, 12 and 14.",
  "Four observations precede it. The rank is 5.");
ask("Retain the original labels","In an ordered list of ten curing times the group labels are A, B, A, B, A, B, A, B, B, B. What is the rank sum for A?",
  pool,start(3,0),16,"Use the positions occupied by A.",
  "The A positions are 1, 3, 5 and 7.",
  "Their sum is ~1+3+5+7=16~.");
ask("Reconcile both group totals","Ten measurements have been ranked from 1 to 10. The four measurements in A have a rank sum of 16. Find the sum for the six measurements in B.",
  pool,start(3,0),39,"Every position is assigned to exactly one group.",
  "The full total is ~10(11)/2=55~.",
  "Remove A's contribution to get ~55-16=39~.");
ask("Move one measurement past a neighbour","A has times 8, 12, 19 and 15.5. B has 10, 14, 17, 21, 24 and 27. A's final time is corrected from 15.5 to 17.5. Find A's revised ascending rank sum.",
  pool,start(4,0),17,"Check which labelled value was passed.",
  "The changed time moves from rank 5 to rank 6 by passing the B value 17.",
  "The revised A positions are 1, 3, 6 and 7, giving 17.");

section("Reverse the positions of the selected group",undefined,10,[6,7,9,10],
  "Let m be the smaller sample size, n the larger and ~N=m+n~. Write ~R_m~ for the ascending rank sum of the selected group of size m. To express unusually high values by a small sum, change every selected rank r to ~N+1-r~. The reversed sum is ~R'_m=m(N+1)-R_m~.",
  ["Strengths near the top","Four samples of film A occupy positions 4, 8, 9 and 10 in a pooled strength list of ten. The ascending sum is 31. Reading downwards from the strongest gives 7, 3, 2 and 1, totalling 13. As a check, ~31+13=4(11)=44~. The other six films have ascending total 24."]);
ask("Turn one position around","In a combined list of ten film strengths a specimen ranks fourth from the weakest. What is its rank from the strongest?",
  reverse,start(3,1),7,"The two positions add to eleven.",
  "There are six stronger specimens.",
  "The descending rank is ~10+1-4=7~.");
ask("Sum high positions","The four specimens of film A have ascending ranks 4, 8, 9 and 10. Calculate the rank sum to be reversed.",
  reverse,start(3,0),31,"Check that every listed position is included.",
  "Pair the terms as ~4+10=14~ and ~8+9=17~.",
  "The ascending total is ~14+17=31~.");
ask("Recover the two sums for A","For four specimens of A among ten, the ascending A sum is 31. Enter the reversed sum for A and the ascending sum for B, in that order.",
  reverse,start(3,1),[13,24],"These subtractions have different starting totals.",
  "Reversing four positions gives ~4(11)-31=13~.",
  "The complete list totals 55. The other group has ~55-31=24~.","ordered");
ask("Locate the most extreme allocation","A is the smaller sample of four among ten. Find the largest possible ascending rank sum for A.",
  reverse,start(0,0),34,"Allocate the highest four positions.",
  "The positions are 7, 8, 9 and 10.",
  "The maximum is 34. Its reverse is the minimum ~1+2+3+4=10~.");
ask("Choose the appropriate sum for high strength","Film A has four measurements and B has six. A's ascending rank sum is 30. The planned alternative is that A tends to be stronger. What small-direction statistic should be compared with the lower critical value?",
  reverse,start(4,1),14,"An increase puts A near the top of the original order.",
  "Use the reversed ranks of the four A specimens.",
  "Calculate ~4(10+1)-30=14~.");

section("Follow the smaller sample through the alternative",undefined,11,[11,12,14,15],
  "Write the alternative in words about the group you actually rank. For comparable distributions, if A tends higher, B tends lower. With m = 4 and n = 6 the one-sided 5% lower critical value is 13. Reject when the appropriate sum is at most 13.",
  ["The claim names the larger sample","Six A sheets have strengths 16, 18, 20, 24, 26, 28. Four B sheets give 10, 12, 14, 22. A is predicted stronger. B occupies ranks 1, 2, 3 and 7, so its ascending total is 13. At the one-sided 5% boundary we reject identity in favour of higher A strengths."]);
ask("Select the table block","A has six independent strengths and B has four. The prediction concerns A. Which group supplies the smaller sample for the rank-sum table?",
  small,start(3,0),"Group B","Choose by sample size.",
  "The smaller size is ~m=4~ and the larger size is ~n=6~.",
  "Group B supplies the four positions even though the wording focuses on A.",
  ["Group A","Both groups pooled as a sample of four","Group B","The group with the larger median"]);
ask("Compute the selected sum","In ascending order the ten strength labels are B, B, B, A, A, A, B, A, A, A. If higher strengths in A were predicted, find the relevant small rank sum.",
  small,start(3,0),13,"The prediction puts the smaller group B at the low end.",
  "B has ascending positions 1, 2, 3 and 7.",
  "Add them to obtain ~1+2+3+7=13~.");
ask("Interpret equality with the boundary","Independent samples from comparable continuous symmetric populations give an ascending rank sum of 13 for the four B sheets. Six A sheets were predicted to be stronger. The 5% one-tailed critical value is 13. What follows?",
  small,start(3,0),"Evidence that A tends to be stronger","Check which group the low total describes.",
  "A low B sum supports higher strengths in A. The value 13 is in the rejection region.",
  "Reject identity in favour of the planned shift towards higher A strengths.",
  ["Evidence that A tends to be stronger","Evidence that B tends to be stronger","Insufficient evidence because equality is excluded","All A sheets are stronger than every B sheet"]);
ask("Reverse the prediction before testing","In a separate trial with six A and four B observations, A was predicted to have lower values. The ascending B rank sum is 13. Calculate the directional statistic to compare with 13.",
  small,start(3,1),31,"Identify the expected direction for B.",
  "Low A values imply high B values. Use the reversed sum for B.",
  "This is ~4(11)-13=31~. It exceeds the cutoff and does not support the prediction.");
ask("Use the correct row and column","A table gives one-tailed 5% lower cutoffs of 12 for sizes 4 and 5, and 13 for sizes 4 and 6. Two groups have four and six observations. What is the largest ascending smaller-group total that supports a predicted decrease at 5%?",
  small,start(3,0),13,"Use the size of the other sample for the row.",
  "Read the block for 4 and the row for 6.",
  "The appropriate one-tailed entry is 13. All attainable totals up to 13 are included.");

section("Count equally likely allocations",undefined,10,[16,17,19],
  "Under identity of the two continuous distributions, each subset of m positions for A is equally likely when A has size m. An exact tail includes the observed sum. For either direction use ~W=\\min(R_m,R'_m)~ and the two-tailed critical value.",
  ["Why the columns differ","Four A observations among ten give ~\\binom{10}{4}=210~ allocations. Counts for sums 10, 11, 12 and 13 are 1, 1, 2 and 3. The lower probability through 13 is ~7/210~. The two-sided probability is ~14/210~, exceeding 5%. Up to 12 the two tails contain eight allocations, so 12 is the two-sided 5% cutoff."]);
ask("Count possible group assignments","Four A observations are interspersed with six B observations in an ordered list. Under identity, how many equally likely subsets of positions belong to A?",
  tails,start(3,0),210,"Choose four positions without arranging them internally.",
  "Once four positions are chosen for A, the remaining six belong to B.",
  "The count is ~\\binom{10}{4}=10(9)(8)(7)/24=210~.");
ask("Enumerate one attainable total","In a pool of ten, how many different sets of four ranks for A have sum exactly 12?",
  tails,start(2,0),2,"Start with 1, 2, 3, 4 and distribute two extra units without repeating a position.",
  "Increase 4 to 6, giving {1, 2, 3, 6}. Alternatively increase 3 and 4 to 4 and 5.",
  "The second set is {1, 2, 4, 5}. These are the only two sets.");
ask("Calculate a lower-tail probability","For four A positions among ten, the counts for sums 10 through 13 are 1, 1, 2 and 3. A decrease was predicted and the observed total is 13. Find the exact probability.",
  tails,start(3,0),"1/30","Include allocations strictly below 13 as well as those at 13.",
  "The counts add to ~1+1+2+3=7~.",
  "Out of 210 allocations the probability is ~7/210=1/30~.");
ask("Allow a shift in either direction","The smaller sample of four among ten has rank total 13. Seven of 210 allocations have totals at most 13. The upper extreme is disjoint and equally likely. Calculate the exact two-sided probability.",
  tails,start(3,1),"1/15","Count the reflected placements as well.",
  "Reflection of every position changes a total of 13 to ~44-13=31~. The upper tail includes all totals of at least 31.",
  "There are fourteen extreme allocations, so ~p=14/210=1/15~.");
ask("Select the two-sided cutoff","For sizes four and six, the two-sided probabilities through W = 12 and through W = 13 are 8/210 and 14/210 respectively. Find the largest permissible 5% cutoff.",
  tails,start(2,1),12,"Choose the last value whose rejection probability fits the level.",
  "The two probabilities are approximately 0.0381 and 0.0667.",
  "The first is within 5% and the second exceeds it. The cutoff is 12.");

section("Handle equal group sizes",undefined,12,[21,22,24,26],
  "For equal group sizes select either group in advance and keep track of the direction. With five in each group, the ascending rank sum for A equals the reversed rank sum for B. The one-sided 5% lower cutoff is 19 and the two-sided 5% cutoff is 17.",
  ["Response times at two kiosks","Five users of kiosk A have ranks 1, 2, 3, 4 and 9. The other five use B. The prediction is shorter times at A. A's ascending sum is 19. B's ascending sum is 36, giving a reversed sum of ~5(11)-36=19~. Both calculations give the same one-sided rejection at 5%."]);
ask("Find the quicker kiosk's total","In a comparison of two independent groups of five users, A has the first four positions and position 9 in the ascending order of response time. Calculate the A sum.",
  equal,start(4,0),19,"Short response times occur at the beginning.",
  "The first four positions total ~1+2+3+4=10~.",
  "Add 9 to get ~R_A=19~.");
ask("Change the selected group","For two groups of five the ascending rank sum for A is 19. Calculate B's ascending sum and B's reversed sum, in that order.",
  equal,start(4,1),[36,19],"With ten ranks, both the full total and the reversal constant are 55 here.",
  "B has ascending total ~55-19=36~.",
  "Its reversed sum is ~5(11)-36=19~.","ordered");
ask("Quantify the evidence at a boundary","With five users per kiosk, 12 out of 252 assignments have an A rank sum of at most 19. Find the exact probability for a predicted decrease at A.",
  equal,start(4,0),"1/21","Use the fraction of favourable assignments.",
  "The lower tail contains 12 assignments.",
  "Divide by 252 and simplify ~12/252=1/21~.");
ask("Use the alternative specified in advance","A study of two groups of five asked whether response times differ in either direction. W = 19. The 5% one-sided cutoff is 19 and the two-sided cutoff is 17. What follows?",
  equal,start(4,0),"Insufficient evidence of a difference","Select the column for the planned alternative.",
  "A two-sided question requires the cutoff 17.",
  "The observed value 19 exceeds 17. The sample provides insufficient evidence of a shift in either direction.",
  ["A is significantly quicker","Insufficient evidence of a difference","B is significantly quicker","The distributions must be identical"]);
ask("Explain why the equality works","There are k observations in each group. The reversal constant is ~k(2k+1)~. Show why this equals the total of all ascending ranks, then enter that total for k = 7.",
  equal,start(4,1),105,"Sum the first 2k integers.",
  "The complete rank total is ~2k(2k+1)/2~.",
  "This simplifies to ~k(2k+1)~. With seven per group the value is ~7(15)=105~.");

ask("Check the meaning of a location claim","Two independent continuous symmetric populations have very different shapes. A researcher wants to interpret a rank-sum rejection as evidence solely about their medians. What is missing?",
  equal,start(5,0),"Comparable distribution shapes and spreads","Separate the identity null from an interpretation as a shift.",
  "Differences between populations can involve more than their centres.",
  "Comparable shape and spread support a pure location interpretation. Without this condition the claim about medians alone is too strong.",
  ["Matching each person with a partner","Comparable distribution shapes and spreads","A requirement that both groups have size five","An assumption that every rank is normally distributed"]);
ask("Check the next attainable probability","Five A users have ranks summing to 20. Of 252 possible allocations, 12 give sums at most 19 and seven give exactly 20. Calculate the lower-tail probability for shorter times at A.",
  equal,start(5,0),"19/252","Use the complete inclusive tail.",
  "There are ~12+7=19~ allocations in the tail.",
  "The result is ~19/252~, above the 5% level.");

section("Make the direction explicit",undefined,7,[28,29,30],
  "Name both populations and state the identity null. Identify the smaller group. Record its ascending and descending sums, choose the one that supports the alternative and use the appropriate table entry. Report the result in context.",
  ["Breaking loads","Four samples of cord A have loads 16, 24, 26, 28 while six B samples give 10, 12, 14, 18, 20, 22. Assume independent observations and continuous symmetric distributions of comparable shape. A was predicted stronger. Its positions 4, 8, 9, 10 give 31 and its reversed total is 13. The one-sided 5% cutoff is 13, so there is evidence of greater breaking loads in A."]);
ask("Exit · pool the loads","Cord A has breaking loads 16, 24, 26, 28. Cord B has 10, 12, 14, 18, 20, 22. Calculate the pooled ascending rank of A's smallest load.",
  reverse,start(3,0),4,"Count all loads below 16.",
  "Three B specimens break at loads below 16.",
  "The first A specimen therefore occupies position 4.");
ask("Exit · choose the evidence for stronger cord","Four samples of A among ten give ascending total 31. A was predicted stronger. Find the reversed sum used for that claim.",
  reverse,start(3,1),13,"Keep the four A observations.",
  "Reversing each of their ranks uses the constant ~4(11)=44~.",
  "The selected statistic is ~44-31=13~.");
ask("Exit · change the research question","A separate cord study with four A and six B samples asks about a shift in either direction. The two A rank totals are 31 and 13. The two-sided 5% cutoff is 12. Which report is justified?",
  tails,start(3,1),"Insufficient evidence of a shift at 5%","Use W and the specified two-sided cutoff.",
  "The smaller of the ascending and reversed sums is ~W=13~.",
  "Since 13 exceeds 12, do not reject the identity hypothesis. There is insufficient evidence of a shift in breaking loads.",
  ["A is proven stronger","A and B are identical","Insufficient evidence of a shift at 5%","Every B load exceeds every A load"]);

export const fsNonparamRankSumDeck=assemble(advancedLessons.find(l=>l.id==="fsNonparamRankSum")!,groups,cards,{model:pool,seed:start(3,0)},{
  hook:"Can a claim about six specimens be tested by adding the ranks of the other four?",
  objective:"Combine independent samples, reverse a rank sum when the direction requires it and justify an exact one-sided or two-sided decision.",
  success:"I can explain the selected group, the direction of the order and the critical column before reporting a result.",
  codes:"9231 Further Probability & Statistics · 4.4 Non-parametric tests · Independent samples and rank sums",
  homework:"Four independent A samples last 17, 19, 26 and 28 hours. Six unrelated B samples last 10, 11, 12, 14, 16 and 20 hours. Assume comparable continuous symmetric populations. Find the ascending and reversed A totals. Test for longer life in A at 5% using cutoff 13. Compare with a planned two-sided test using cutoff 12.",
  examples,notes:[
    ["Samples","Check independence and symmetry before ranking the combined observations."],
    ["Labels","Rank from the smallest value upwards and keep the group attached."],
    ["Reversal","Add the reversed positions of the same m observations."],
    ["Direction","A high sum becomes a small reversed sum."],
    ["Critical value","Select by both sample sizes and the planned number of tails."]
  ]
});
