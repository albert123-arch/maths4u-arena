import {advancedLessons} from "./public-advanced-lessons";
import type {FSNonparamMixedModel} from "./public-fs-non-parametric-mixed-problems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSNonparamMixedModel>();
const delays="fsAuditSigns",scores="fsAuditPairs",life="fsAuditPool",paired="fsAuditSignedZ",pool="fsAuditPoolZ";
const start=(...v:number[])=>[...v,0];

section("Choose a test for dispatch delays",undefined,10,[1,2,4],
  "Before calculating, name the population variable, define the null value and identify the direction of the question. Check the sample design and distributional assumptions. Use exact probabilities for small samples where available. A choice of method should have a stated reason.",
  ["An earlier dispatch","Nine independent continuous dispatch times in minutes are 27, 23, 21, 24, 20, 17, 22, 18 and 19. The distribution may be skewed. Test a median of 26 against a lower median. Only one reading exceeds 26, so the lower sign probability is ~(1+9)/512~. At 5% there is evidence of an earlier median dispatch."]);
ask("Select the evidence to retain","Nine independent dispatch delays have a continuous distribution of uncertain symmetry. The manager asks whether the population median has fallen below 26 minutes. Which procedure is most appropriate?",
  delays,start(1,0),"Single-sample sign test","There is one population and the target is its median.",
  "The skewness risk makes a signed-rank model difficult to justify.",
  "Count observations on either side of the proposed median. The sign test needs no assumption of symmetry.",
  ["Independent rank-sum test","Paired t-test","Single-sample sign test","Matched-pairs signed-rank test"]);
ask("State the lower alternative","Let m be the population median dispatch delay. The company aims to reduce it from 26 minutes. Choose the hypotheses for the planned test.",
  delays,start(1,0),"Null m = 26 and alternative m < 26","The alternative should describe the improvement.",
  "The proposed reference is ~H_0:m=26~.",
  "A shorter delay gives ~H_1:m<26~. Both refer to the population.",
  ["Null m = 26 and alternative m < 26","Null m = 0 and alternative m > 0","Null m = 26 and alternative m > 26","Null sample median = 26 and alternative sample median < 26"]);
ask("Count observations above the claim","Delays are 27, 23, 21, 24, 20, 17, 22, 18 and 19 minutes. Define S as the number strictly above 26. Find S.",
  delays,start(1,0),1,"Keep the positive direction even when testing for a decrease.",
  "The only observation above 26 is 27.",
  "Hence just one observation contributes a positive sign.");
ask("Supply the inclusive probability","Under the null ~S\\sim\\mathrm{Bin}(9,0.5)~. A fall is predicted and the observed count above the reference is 1. Find the exact p-value.",
  delays,start(1,0),"5/256","Include the all-negative sample.",
  "The lower tail includes zero positives in one way and one positive in nine ways.",
  "Divide by ~2^9=512~ to get ~10/512=5/256~.");
ask("Use the stated level","The exact probability for a median reduction is 5/256. The 1% level was fixed before the data were observed. What should the company conclude?",
  delays,start(1,0),"Insufficient evidence of a reduction at 1%","Compare the probability with 0.01.",
  "The exact fraction is approximately 0.01953, which exceeds 0.01.",
  "The 1% requirement has not been met. A different decision at 5% does not justify changing the plan.",
  ["The median is exactly 26 minutes","Insufficient evidence of a reduction at 1%","The median has significantly increased","The reduction is significant at every level"]);

section("Test a change in matched scores",undefined,10,[6,7,9,10],
  "Look for a real link between observations. Use one difference for each individual and state its direction. Signed ranks use both sign and distance order when the differences are continuous, independent across pairs and symmetric. A gain may appear as either a positive or negative change depending on the subtraction.",
  ["Nine matched learners","For after minus before, the changes are −4, 7, −1, 5, 2, 9, 8, 3 and 6. Their distances are the ranks 1 through 9 in a mixed order. The negative rank total is 5 and the positive total is 40. Test a zero median change against a positive median. Ten of the 512 null patterns have Q at most 5, giving evidence of improvement at 5%."]);
ask("Match the procedure to the response","The same nine learners complete a test before and after training. Changes are independent across learners, continuous and symmetric. Which procedure uses the order of the absolute changes to test a median improvement?",
  scores,start(2,0),"Wilcoxon matched-pairs signed-rank test","The before and after scores within a row belong to the same person.",
  "Form nine differences. The sign test discards their relative magnitudes.",
  "The matched-pairs signed-rank procedure restores each sign after ranking the absolute differences.",
  ["Wilcoxon matched-pairs signed-rank test","Independent rank-sum test","Two-sample test of unrelated means","Paired sign test"]);
ask("Construct the adverse column","The changes after minus before are −4, 7, −1, 5, 2, 9, 8, 3 and 6. Calculate the sum of the magnitudes of negative ranks.",
  scores,start(2,0),5,"Order the nine distances before selecting the losses.",
  "The distances are 1 through 9 with no repeats. The two adverse changes are −4 and −1.",
  "Their ranks are 4 and 1. Therefore ~Q=5~.");
ask("Check both rank sums","For nine matched changes the negative rank magnitude total Q equals 5. Find P.",
  scores,start(2,0),40,"Both rank columns together contain ranks 1 to 9.",
  "The total is ~9(10)/2=45~.",
  "The positive ranks sum to ~45-5=40~.");
ask("Change the sign convention","With after minus before, P = 40 and Q = 5. The analyst now takes before minus after. Which statistic should be small under the original improvement claim?",
  scores,start(2,1),"The new P, equal to 5","Favourable changes now have negative signs.",
  "The new alternative is a negative median. The adverse ranks are the new positive ranks.",
  "The signs swap, so the new P equals the original Q of 5.",
  ["The new Q, equal to 40","The new P, equal to 40","The new Q, equal to 5","The new P, equal to 5"]);
ask("Rebuild the tail from rank patterns","For nine pairs the counts of possible negative subsets with totals 0 to 5 are 1, 1, 1, 2, 2 and 3. The predicted increase gives Q = 5. Find the exact one-sided probability.",
  scores,start(2,0),"5/256","The null sign assignments are equally likely by symmetry and independence.",
  "The inclusive count is ~1+1+1+2+2+3=10~.",
  "Out of 512 patterns the probability is ~10/512=5/256~. It is less than 5%.");

section("Compare unrelated materials",undefined,11,[11,12,14,15],
  "For two independent groups rank all observations together. Test identity of their continuous symmetric distributions. For a location interpretation assume comparable shapes and spreads. Retain the group labels and select the smaller group for the table.",
  ["Wear resistance","A lasts 18, 24, 27 and 31 hours. B lasts 13, 15, 17, 21 and 23 hours. The four A positions are 4, 7, 8 and 9. Their total is 28 and the reversed sum is ~4(10)-28=12~. A was predicted to last longer. The one-sided 5% cutoff is 12, giving evidence of longer life in A."]);
ask("Choose a design for independent specimens","Four A specimens and five unrelated B specimens are tested until failure. The continuous lifetime populations are symmetric with comparable shapes. Which rank procedure compares these two samples?",
  life,start(2,0),"Wilcoxon rank-sum test","The group labels survive pooling.",
  "No specimen has a paired measurement from the other material.",
  "Rank the combined lifetimes and sum the positions for the smaller sample.",
  ["Matched-pairs signed-rank test","Wilcoxon rank-sum test","Single-sample sign test","Paired sign test"]);
ask("Locate A in the pooled order","The lifetime readings are A = 18, 24, 27, 31 and B = 13, 15, 17, 21, 23. Enter the four ascending ranks of A in increasing order.",
  life,start(2,0),[4,7,8,9],"Write the nine readings in one ascending list.",
  "Three B readings precede 18. The next two B readings are 21 and 23.",
  "A therefore occupies positions 4, 7, 8 and 9.","ordered");
ask("Reverse the smaller sample","A has ascending total 28 from four observations in a pooled list of nine. Enter its reversed total.",
  life,start(2,0),12,"Transform all four positions, keeping them in A.",
  "Each position and its reverse sum to 10.",
  "The reversed total is ~4(10)-28=12~.");
ask("Defend a table choice","For group sizes 4 and 5, the 5% one-tailed critical value is 12 and the two-tailed value is 11. The planned claim is longer life for the smaller group A, whose reversed sum is 12. What follows?",
  life,start(2,0),"Reject identity in favour of longer life in A","Long life corresponds to high ascending ranks and low reversed ranks.",
  "Use the one-sided critical value 12.",
  "The relevant reversed sum equals the boundary. There is evidence for the planned direction.",
  ["Use 11 and do not reject","Reject in favour of shorter life in A","Reject identity in favour of longer life in A","The result proves every A specimen outlasts B"]);
ask("Evaluate a two-sided research question","A second study with four A and five B readings gives W = 12. Four of the 126 allocations are as extreme in each direction, with disjoint tails. Calculate the exact probability for either shift.",
  life,start(2,1),"4/63","Add the two allocation counts.",
  "There are eight allocations in the two tails.",
  "The probability is ~8/126=4/63~, exceeding 5%. There is insufficient evidence of a shift.");

section("Approximate a sum of signed ranks",undefined,10,[16,17,19],
  "For n independent paired changes, form one rank sum P. Under a zero median and symmetry its mean is ~n(n+1)/4~ and variance ~n(n+1)(2n+1)/24~. A continuity correction includes the observed integer. Use the unrounded standard deviation.",
  ["A time-saving claim","For 25 matched jobs use new minus old time. Test a zero median change against a reduction. With P = 100 the inclusive boundary is 100.5. The mean is 162.5 and variance 1381.25. Hence ~z=(100.5-162.5)/\\sqrt{1381.25}\\approx-1.6682~. The lower probability is about 0.04764, giving evidence of a reduction at 5%."]);
ask("Identify the model for paired jobs","Twenty-five independently selected jobs are timed under both systems. With continuous symmetric changes, a median reduction is tested using the positive rank sum. What is the null mean of P?",
  paired,start(3,0),"162.5","There are 25 changes among the 50 times.",
  "The ranks 1 to 25 add to 325.",
  "By symmetry the expected positive total is half of 325, giving 162.5.");
ask("Calculate the signed-rank variance","With 25 independent pairs under the symmetric null, calculate the variance of the positive rank sum.",
  paired,start(3,0),"1381.25","Each absolute rank contributes a quarter of its square to the variance.",
  "The sum of squares from 1 to 25 is ~25(26)(51)/6=5525~.",
  "A quarter of this is ~5525/4=1381.25~.");
ask("Choose the correct edge for a saving","For new minus old times the observed positive rank sum is 100. The team predicts a decrease. Find the corrected boundary in the normal calculation.",
  paired,start(3,0),"100.5","A saving gives a small positive sum.",
  "Use the probability of P at most 100.",
  "The continuous lower tail ends halfway between 100 and 101, at 100.5.");
ask("Complete the saving calculation","For a reduction the lower boundary is 100.5 under a normal model with mean 162.5 and variance 1381.25. Give the approximate p-value to five decimal places.",
  paired,start(3,0),"0.04764","Use a cumulative probability at the standardised boundary.",
  "Calculate ~z=-62/\\sqrt{1381.25}~ without rounding the square root.",
  "The lower area is approximately 0.04763518, giving 0.04764.","precision");
ask("Verify by reflection","A test on 25 paired changes uses P at most 100. Give the equivalent minimum Q and the corrected continuous upper-tail boundary for Q, in that order.",
  paired,start(3,1),[225,224.5],"Use the complete rank total of 325.",
  "Since ~Q=325-P~, the event is Q at least 225.",
  "The corresponding upper tail begins at ~225-0.5=224.5~.","ordered");

section("Approximate a sum of pooled ranks",undefined,12,[21,22,24,26],
  "For independent groups of sizes m and n, with m the smaller, use a pooled rank sum. Under identity its normal model has mean ~m(m+n+1)/2~ and variance ~mn(m+n+1)/12~. A question about the larger group must be translated into a direction for the selected smaller group.",
  ["Absorption by two fabrics","Twelve A and 36 B strips give an ascending A sum of 365. The continuous symmetric populations have comparable shapes. Test identity against higher absorption by A. The model has mean 294 and standard deviation 42. The upper area starts at 364.5, giving ~z=70.5/42~ and probability about 0.04662. This supports the claim at 5%."]);
ask("Select the two sizes","An absorption trial uses twelve strips from A and 36 independent strips from B. Enter the smaller sample size and the total number of ranked strips.",
  pool,start(3,0),[12,48],"The second entry includes both groups.",
  "The selected group has 12 readings.",
  "Ordering all readings gives ~12+36=48~ positions.","ordered");
ask("Calculate the pooled expectation","For groups of 12 and 36, find the expected sum of the twelve selected positions under identical distributions.",
  pool,start(3,0),294,"The mean of the integers 1 through 48 is 24.5.",
  "Under the null the selected group is a random subset of the pooled positions.",
  "Its expected rank sum is ~12(24.5)=294~.");
ask("Calculate the pooled standard deviation","The selected size is 12, the other size 36 and the pooled size 48. Calculate the standard deviation of the rank sum under the null.",
  pool,start(3,0),42,"Find the variance and take a square root.",
  "The pooled-sum variance is ~12(36)(49)/12=1764~.",
  "The standard deviation is ~\\sqrt{1764}=42~.");
ask("Use the correct variable","A has 12 readings and B has 36. A higher level of absorption is predicted for A, whose ascending rank total is 365. Give the corrected upper-tail standard score as an exact fraction.",
  pool,start(3,0),"47/28","Use the pooled parameters 294 and 42.",
  "Begin the upper area at ~365-0.5=364.5~.",
  "Standardising gives ~70.5/42=141/84=47/28~.");
ask("Calculate an upper probability","For the absorption comparison the positive standardised edge is 47/28. Use a normal calculator to find the approximate one-tailed p-value to five decimal places.",
  pool,start(3,0),"0.04662","Keep the exact score in the cumulative function.",
  "Calculate ~1-\\Phi(47/28)~.",
  "The upper probability is approximately 0.04661780, giving 0.04662.","precision");
ask("Check an alternative specification","A trial of 12 A and 36 B strips was designed to detect any difference. The corrected upper area for the observed large A sum is 0.04661780. Which conclusion follows at 5%?",
  pool,start(3,1),"Insufficient evidence of a difference","Reflect the corrected boundary to obtain the second tail.",
  "The two-sided probability is approximately ~2(0.04661780)=0.09323560~.",
  "It exceeds 0.05. A directional rejection cannot be substituted for this planned two-sided test.",
  ["A is significantly higher in the planned test","Insufficient evidence of a difference","A is significantly lower","The two absorption distributions are proven equal"]);
ask("Recover the other group's sum","Among 48 observations the ascending sum for the 12 observations in A is 365. Find the ascending rank sum for B.",
  pool,start(3,0),811,"Check the total for the pooled order.",
  "The total is ~48(49)/2=1176~.",
  "The remaining 36 positions have sum ~1176-365=811~.");

section("Review a complete recommendation",undefined,7,[28,29,30],
  "A clear report identifies the unit of observation, hypotheses, assumptions, test and relevant tail. Show enough arithmetic for someone to reconstruct the probability. Give the decision at the stated level using the original measurement and population.",
  ["A second fabric trial","For independent groups of 12 and 36, the smaller group's rank sum is 380. Assume the same model and a two-sided 5% alternative. The positive edge is 379.5. The standard score is ~85.5/42~. Doubling the upper area gives approximately 0.04178. There is evidence of a difference in absorption under the comparable-shape assumption."]);
ask("Exit · separate the two large-sample laws","A report uses 25 independent changes in paired times. Which model belongs to the sum of their positive ranks under a symmetric null?",
  paired,start(3,0),"Mean 162.5 and variance 1381.25","Count changes rather than pooled observations.",
  "Use the signed-rank moments with n = 25.",
  "The mean is ~25(26)/4=162.5~ and the variance is ~25(26)(51)/24=1381.25~.",
  ["Mean 294 and variance 1764","Mean 25 and variance 25","Mean 162.5 and variance 1381.25","Mean 12.5 and variance 6.25"]);
ask("Exit · correct an extreme allocation","The smaller sample in a pooled absorption study has an ascending sum of 380. For the upper part of a two-sided normal approximation, find the corrected rank boundary.",
  pool,start(6,1),"379.5","Include the whole observed cell.",
  "An upper event starts with the observed integer.",
  "The continuous boundary is ~380-0.5=379.5~.");
ask("Exit · distinguish inference from proof","A two-sided comparison of independent fabric samples gives an approximate probability of 0.04178. The planned level is 5% and comparable population shapes are justified. Which final sentence is appropriate?",
  pool,start(6,1),"There is evidence of a location difference in absorption","Compare the probability with the planned threshold.",
  "The probability is below 0.05. Reject identity in this comparison.",
  "The location interpretation follows from the shape assumption. The result does not guarantee the ordering of individual strips.",
  ["Every A strip absorbs more than every B strip","There is evidence of a location difference in absorption","The null has probability 0.04178","The samples must have different variances"]);

export const fsNonparamMixedDeck=assemble(advancedLessons.find(l=>l.id==="fsNonparamMixed")!,groups,cards,{model:delays,seed:start(1,0)},{
  hook:"A sum of ranks may come from one sample, matched changes or two independent groups. Can you identify its null law before reaching for a formula?",
  objective:"Select an appropriate non-parametric procedure and give a complete exact or approximate test with a defensible conclusion.",
  success:"I can define the statistic, support my test choice, check the critical comparison and describe what the result means in context.",
  codes:"9231 Further Probability & Statistics · 4.4 Non-parametric tests · Mixed examination problems",
  homework:"A company compares twelve new and 36 traditional independent sensors. Response times have comparable continuous symmetric distributions. The new sensors have ascending rank sum 223. Test whether they respond faster at 5%. State the assumptions and hypotheses, calculate the corrected probability and compare the conclusion with a test for any difference.",
  examples,notes:[
    ["Question","Name the population feature and state the predicted direction."],
    ["Design","Decide whether pairing is genuine or groups are independent."],
    ["Evidence","Use signs, ranks of absolute differences or a pooled order as the design requires."],
    ["Calculation","Match the correct null law to the statistic and include the observed boundary."],
    ["Report","Give a conclusion about the original claim at the chosen level."]
  ]
});
