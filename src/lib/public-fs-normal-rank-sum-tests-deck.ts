import {advancedLessons} from "./public-advanced-lessons";
import type {FSNonparamRankNormalModel} from "./public-fs-normal-rank-sum-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSNonparamRankNormalModel>();
const ranks="fsGroupPositions",law="fsGroupLaw",gain="fsGroupGain",other="fsGroupSaving",both="fsGroupChange";
const start=(...v:number[])=>[...v,0];

section("Choose one pooled rank sum",undefined,10,[1,2,4],
  "Assume independent random samples from two continuous symmetric populations, with no ties. Test identity of the population distributions. A location interpretation needs comparable shape and spread. Let m denote the smaller sample size, n the other size and ~N=m+n~. Rank all N readings in ascending order. Add the m selected positions to obtain ~R_m~.",
  ["One group in the middle","Fifteen A bearings occupy ranks 14 to 28 among 35 lifetimes. There are 15 positions in this inclusive block. The average position is ~\\frac{14+28}{2}=21~, so ~R_A=15(21)=315~. The other twenty positions also sum to 315, but the average position for B is only 15.75."]);
ask("Count the positions in a block","Bearings from supplier A occupy positions 14 through 28 inclusive among 35 measurements. How many readings came from A?",
  ranks,start(7,0),15,"Remember both endpoints.",
  "The span between the two end positions is 14.",
  "Including the initial position gives ~28-14+1=15~.");
ask("Compute the selected total","Supplier A occupies the consecutive pooled ranks from 14 to 28. Find the sum of these ranks.",
  ranks,start(7,0),315,"Consecutive integers form an arithmetic sequence.",
  "There are fifteen ranks and their mean is ~(14+28)/2=21~.",
  "The selected sum is ~15(21)=315~.");
ask("Compare average positions","Fifteen A bearings and twenty B bearings each have a group rank sum of 315. Enter the average rank for A and then B.",
  ranks,start(7,0),[21,15.75],"Use each group's own size as divisor.",
  "For A divide 315 by 15 to obtain 21.",
  "For B divide 315 by 20 to obtain 15.75. Equal totals need not mean equal average ranks.","ordered");
ask("Reverse all fifteen positions","A group of size 15 has an ascending rank sum of 315 in a pooled sample of 35. Calculate its descending rank sum.",
  ranks,start(7,1),225,"Each selected position r becomes 36 minus r.",
  "The sum of both rankings for this group is ~15(36)=540~.",
  "Subtract the original 315 to get 225.");
ask("Predict the effect of a slide","The A block moves from ranks 14 through 28 to ranks 15 through 29. By how much does the A sum increase?",
  ranks,start(8,0),15,"Track one member of the block at a time.",
  "Each of the fifteen selected ranks increases by one.",
  "The total increases by 15. Equivalently, remove rank 14 and add rank 29.");

section("Construct the pooled normal model",undefined,10,[6,7,9,10],
  "For sufficiently large groups beyond the exact table, model a single selected sum by ~Y\\sim\\mathrm{N}(\\mu,\\sigma^2)~. Under identity, ~\\mu=m(N+1)/2~ and ~\\sigma^2=mn(N+1)/12~. The ranks are selected without replacement. The minimum of the ascending and reversed sums has a different distribution.",
  ["A pooled total of 35 readings","For sizes 15 and 20 the mean rank of one position is 18. The expected selected sum is ~15(18)=270~. Its variance is ~15(20)(36)/12=900~. Use the standard deviation 30 for standardising."]);
ask("Recover the sample sizes","An independent-samples comparison pools 35 measurements. The smaller group contributes 15. Give m, n and N in that order.",
  law,start(4,0),[15,20,35],"Keep the other group size separate from the pooled size.",
  "The selected size is 15. The remaining size is ~35-15=20~.",
  "The ordered sizes are 15, 20 and 35.","ordered");
ask("Find the null centre","For groups of sizes 15 and 20, find the expected sum of the 15 ascending ranks under identical distributions.",
  law,start(4,0),270,"A selected position is equally likely to be any of 1 to 35.",
  "The mean position is ~(1+35)/2=18~.",
  "Fifteen positions have expected total ~15(18)=270~.");
ask("Calculate the rank-sum variance","Find the variance of the smaller group's sum for independent samples of size 15 and 20 under the identity hypothesis.",
  law,start(4,0),900,"Use both sample sizes and one more than the pooled size.",
  "Here ~m=15,n=20,N+1=36~.",
  "The variance is ~15(20)(36)/12=900~.");
ask("Select a variable for standardising","The smaller group of 15 has ascending sum R and reversed sum 540 − R. Which quantity can be modelled directly by a normal variable with mean 270 and standard deviation 30?",
  law,start(4,0),"The ascending sum R","Check the support of each proposed variable.",
  "An individual selected sum is approximately normal for these large samples.",
  "The smaller of the two sums is bounded above by 270. The specified normal model applies to R itself.",
  ["The minimum of the two sums","The ascending sum R","The difference between the largest two ranks","The fixed sum of all 35 ranks"]);
ask("Change only the second sample","Keep m = 15 and increase n from 20 to 24. Find the new null mean and variance of the smaller rank sum, in that order.",
  law,start(4,1),[300,1200],"Recalculate N before using either formula.",
  "The new pooled size is 39, so ~\\mu=15(40)/2=300~.",
  "The variance is ~15(24)(40)/12=1200~.","ordered");

section("Find an upper rejection boundary",undefined,11,[11,12,14,15],
  "Suppose A has size 15 and B has size 20. For an increase in A, large ~R_A~ supports the prediction. Approximate ~\\Pr(R_A\\ge r)~ by ~\\Pr(Y\\ge r-0.5)~. The normal variable here has mean 270 and standard deviation 30. Use ~\\Phi~ for the standard normal cumulative distribution function.",
  ["A marginal strength gain","Two comparable symmetric populations give an A rank sum of 320. Test identity against higher strengths in A. Start the upper area at 319.5, giving ~z=49.5/30=1.65~. The upper probability is approximately 0.04947. This gives evidence for a gain at 5%, but a sum of 319 would give about 0.05298."]);
ask("Express the engineering prediction","The smaller group A is predicted to have greater breaking strength. Both samples are ranked from weakest to strongest. Which event supports this prediction?",
  gain,start(4,0),"An unusually large ascending sum for A","Look for the predicted location of A in the pooled list.",
  "High strengths occur near the end of the ascending list.",
  "The positions belonging to A should therefore have an unusually high total.",
  ["An unusually small ascending sum for A","A decrease in the total of all ranks","An unusually large ascending sum for A","A sample size below 15"]);
ask("Move the edge to include the observation","The observed ascending sum is 320. Find the continuous lower edge for the event that the rank sum is at least 320.",
  gain,start(4,0),"319.5","Include the whole cell centred on 320.",
  "The lower edge of that cell is half a unit below its centre.",
  "Use ~320-0.5=319.5~.");
ask("Standardise the corrected edge","For group sizes 15 and 20 a normal upper area starts at 319.5. Calculate the standard score using mean 270 and variance 900.",
  gain,start(4,0),"1.65","Use the square root of 900.",
  "The distance above the mean is 49.5 and the standard deviation is 30.",
  "The standardised edge is ~49.5/30=1.65~.");
ask("Calculate the probability of a gain","The corrected standard score is 1.65 in a planned upper-tail test. Give the normal probability beyond this score to five decimal places.",
  gain,start(4,1),"0.04947","Subtract the cumulative area from one.",
  "The left area is ~\\Phi(1.65)\\approx0.9505285~.",
  "The right area is approximately 0.0494715, giving 0.04947 to five decimal places.","precision");
ask("Find the least rejecting total","Use the one-tailed 5% critical score 1.64485. The selected rank sum has null mean 270 and standard deviation 30. With continuity correction, what is the smallest ascending sum significant for an increase?",
  gain,start(3,1),320,"Set the corrected lower edge against the normal cutoff.",
  "Require ~r-0.5\\ge270+30(1.64485)=319.3455~.",
  "Hence ~r\\ge319.8455~. The smallest possible integer is 320.");

section("Translate a claim about the larger group",undefined,10,[16,17,19],
  "Now A has 20 observations and B has 15. A prediction that A lasts longer means B should occupy low positions. Use the lower tail for B. Its reversed sum has the same normal parameters and gives the equivalent upper tail.",
  ["Longer life in A","The smaller B sample has rank total 220. Model the inclusive lower tail using 220.5. The score is ~-49.5/30=-1.65~. Reversing B gives ~540-220=320~ and an upper boundary of 319.5. Either calculation gives approximately 0.04947."]);
ask("Choose the tail for B","There are 20 A batteries and 15 B batteries. The prediction is that A lasts longer. Which tail of B's ascending rank sum is relevant?",
  other,start(4,0),"Lower tail","Restate the relative ordering in terms of B.",
  "Longer A lifetimes tend to put B closer to the short end of the pooled order.",
  "The smaller group B should then have an unusually small ascending rank total.",
  ["Upper tail","Both tails","Lower tail","No tail because A is larger"]);
ask("Standardise a small sum","The 15 B batteries have ascending rank sum 220 among 35 lifetimes. Give the continuity-corrected lower-tail score.",
  other,start(4,0),"-1.65","A lower tail ends above the observed integer.",
  "Its boundary is ~220+0.5=220.5~.",
  "Using the selected sum model, ~z=(220.5-270)/30=-1.65~.");
ask("Build the equivalent upper event","For B of size 15 among 35 observations the selected event is an ascending sum of at most 220. Give the least reversed sum in that event.",
  other,start(4,1),320,"The two B sums always add to 540.",
  "The reversed sum is ~540-R_B~.",
  "When ~R_B\\le220~, the reversed sum is at least ~540-220=320~.");
ask("Distinguish the other group's total","Twenty A batteries and fifteen B batteries have a pooled rank total of 630. B's ascending sum is 220. Enter A's ascending sum and B's reversed sum in that order.",
  other,start(4,1),[410,320],"One calculation uses the full rank total and the other uses the size of B.",
  "A's positions add to ~630-220=410~.",
  "Reversing the fifteen B positions gives ~15(36)-220=320~.","ordered");
ask("Explain a mirrored probability","The lower probability for B is 0.04947. The corresponding upper probability for the reversed B sum is also 0.04947. The alternative is that A lasts longer. What should be reported?",
  other,start(4,1),"Evidence of longer lifetimes in A at 5%","The two computations refer to the same placements.",
  "The reflected event uses the same fifteen observations and has the same probability. Use it once.",
  "The probability is less than 0.05, supporting the preselected direction for comparable distributions.",
  ["Use 0.09894 and do not reject","Evidence of longer lifetimes in A at 5%","Evidence of longer lifetimes in B at 5%","Proof that every A battery outlasts every B battery"]);

section("Reflect a two-sided cutoff",undefined,12,[21,22,24,26],
  "For either direction consider an extreme sum and its reflection in the null centre. The two corrected tail areas are equal. Compare their total with the chosen level. Make the comparison before rounding.",
  ["A difference in surface roughness","A has size 15 and B size 20. If A has rank sum 329, its mirror is 211. Use upper edge 328.5 and lower edge 211.5. The scores are ~\\pm1.95~. The combined probability is ~2[1-\\Phi(1.95)]\\approx0.05118~. There is insufficient evidence at 5% of a shift in roughness."]);
ask("Reflect the large sum","With sizes 15 and 20 the smaller sample's rank sum is 329. Find its reflected total under the null model.",
  both,start(4,0),211,"The two totals are equally far from 270.",
  "The observed total exceeds the mean by 59.",
  "The reflected total is ~270-59=211~.");
ask("Correct both integer endpoints","The extreme rank sums are at most 211 or at least 329. Give the lower-tail and upper-tail continuous boundaries in increasing order.",
  both,start(4,0),[211.5,328.5],"Extend each tail to include its final whole cell.",
  "The lower area ends at ~211+0.5=211.5~.",
  "The upper area starts at ~329-0.5=328.5~.","ordered");
ask("Double a smaller tail","For the roughness study the positive corrected z value is 1.95. Give the approximate two-sided p-value to five decimal places.",
  both,start(4,0),"0.05118","Retain all available digits of the tail probability.",
  "One area is ~1-\\Phi(1.95)\\approx0.02558806~.",
  "Doubling gives approximately 0.05117612, or 0.05118 to five decimal places.","precision");
ask("Investigate a disputed result","A roughness comparison gives 0.04922 without correction and 0.05118 with it. The plan specifies a two-sided continuity-corrected test at 5%. Which interpretation follows?",
  both,start(4,1),"Insufficient evidence of a roughness shift","Use the specified calculation.",
  "Moving the two boundaries towards the centre includes additional probability.",
  "The corrected area exceeds 0.05. The data do not establish a shift in either direction.",
  ["The populations are necessarily identical","Insufficient evidence of a roughness shift","Use the smaller result to reject","The test proves a larger mean for A"]);
ask("Find the high rejection endpoint","For a two-sided 5% test use critical scores ~\\pm1.96~, centre 270 and standard deviation 30. What is the smallest integer in the upper rejection region?",
  both,start(5,0),330,"First calculate the normal boundary, then recover the integer.",
  "The upper normal limit is ~270+1.96(30)=328.8~.",
  "Requiring ~r-0.5\\ge328.8~ gives ~r\\ge329.3~, hence 330.");
ask("Find the low rejection endpoint","For the same 5% two-sided test the null centre is 270, the standard deviation is 30 and the critical scores are ~\\pm1.96~. Find the largest whole rank sum in the lower rejection region.",
  both,start(5,0),210,"The continuous lower tail ends half a unit above the integer.",
  "Require ~r+0.5\\le270-1.96(30)=211.2~.",
  "Thus ~r\\le210.7~, giving the endpoint 210.");
ask("Check the next rank sum","For a smaller-sample total of 330, use ~Y\\sim\\mathrm{N}(270,900)~. Find the approximate corrected two-sided probability to five decimal places.",
  both,start(5,0),"0.04733","The relevant upper boundary is 329.5.",
  "The positive score is ~(329.5-270)/30=119/60~.",
  "Using the exact fraction gives ~2[1-\\Phi(119/60)]\\approx0.04733~.","precision");

section("Report an independent comparison",undefined,7,[28,29,30],
  "Name the selected group, its predicted direction and the corrected probability. Keep the identity null separate from claims about particular individuals. A location conclusion relies on comparable population shapes and spreads.",
  ["Longevity of two materials","Twenty A and fifteen B specimens are independent, with continuous symmetric lifetime distributions of comparable shape and spread. Test identity against A lasting longer. The ascending B sum is 215, so ~z=(215.5-270)/30=-109/60~. The lower area is about 0.03463, giving evidence of longer life in A at 5%."]);
ask("Exit · use the smaller sample","Twenty A and fifteen B specimens have a combined rank total of 630. The A sum is 415. Find the B sum to use in a normal rank-sum calculation.",
  other,start(3,0),215,"The pooled ranks are divided between the two groups.",
  "Subtract the twenty A positions' total from 630.",
  "The B sum is ~630-415=215~.");
ask("Exit · correct the tail for longevity","With twenty A and fifteen B lifetimes, the prediction is longer life in A. B has ascending sum 215. Calculate the continuous boundary for B's tail.",
  other,start(3,0),"215.5","The smaller group is predicted to have shorter lifetimes.",
  "Use the lower event ~R_B\\le215~.",
  "Its upper boundary is ~215+0.5=215.5~.");
ask("Exit · interpret a stricter level","A directional longevity study gives a corrected lower-tail probability for B of 0.03463. The team specified a 1% test for longer lifetime in A. What should be reported?",
  other,start(3,0),"Insufficient evidence of longer life in A at 1%","The chosen level is 0.01.",
  "The planned probability 0.03463 exceeds 0.01.",
  "Do not reject identity at the specified level. A 5% comparison would lead to a different decision.",
  ["A is certainly longer lasting","B is significantly longer lasting at 1%","The populations are proven identical","Insufficient evidence of longer life in A at 1%"]);

export const fsNonparamRankNormalDeck=assemble(advancedLessons.find(l=>l.id==="fsNonparamRankNormal")!,groups,cards,{model:ranks,seed:start(7,0)},{
  hook:"The two rank totals can be equal even when the groups have very different average positions. Which group should we follow?",
  objective:"Use a normal approximation for a selected rank sum and apply continuity corrections to independent-sample comparisons.",
  success:"I can translate a claim about the larger group into the correct tail for the smaller group and determine an integer rejection boundary.",
  codes:"9231 Further Probability & Statistics · 4.4 Non-parametric tests · Large independent samples",
  homework:"Two independent samples of 15 and 20 tools have continuous symmetric wear distributions of comparable shape. The 15 tools in A have ascending rank sum 210. Calculate the null moments, test for less wear in A at 5% and compare with a planned test for a change in either direction.",
  examples,notes:[
    ["Design","Pool independent observations and assume no ties."],
    ["Sizes","Use m for the smaller group and n for the other group."],
    ["Scale","Use the variance for a pooled sum and divide by its square root when standardising."],
    ["Direction","A prediction about the larger group determines the opposite direction for the smaller group."],
    ["Rounding","Compare with the significance level before rounding the tail probability."]
  ]
});
