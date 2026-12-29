import {advancedLessons} from "./public-advanced-lessons";
import type {FSNonparamIntroModel} from "./public-fs-understanding-non-parametric-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSNonparamIntroModel>();
const centre="fsResistantCentre",sign="fsOnlySigns",rank="fsRankInformation",match="fsMatchedOrientation",ind="fsSeparateSamples";
const start=(...v:number[])=>[...v,0];

section("Decide what the claim is about",undefined,10,[1,2,4],
  "A parametric procedure uses a probability model with parameters. For a small random sample, a t-test of a mean relies on a normal population. The non-parametric methods here use signs or ranks under specific sampling assumptions. They can be useful when normality is doubtful. Begin with the population quantity in the question. Changing from a mean to a median changes the claim.",
  ["Seven service times","The ordered times are 3, 4, 6, 7, 8, 10 and 11 minutes. Their sum is 49, so the mean and median are both 7. Replace 11 by 39. The sum rises to 77 and the mean becomes 11. The fourth time is still 7. A claim about the median waiting time and a claim about mean staffing cost need different arguments."]);
ask("Find the middle observation","Seven waits in minutes are 3, 4, 6, 7, 8, 10 and 11. Find the sample median.",
  centre,start(0,0),7,"Count how many observations must lie on each side.",
  "With seven ordered observations the middle position is ~(7+1)/2=4~.",
  "The fourth observation is 7 minutes.");
ask("Change one extreme","The seven waiting times are now 3, 4, 6, 7, 8, 10 and 39 minutes. Give the sample mean and sample median in that order.",
  centre,start(7,0),[11,7],"Use the total for the first answer and the position for the second.",
  "The sum is 77 minutes, so the mean is ~77/7=11~.",
  "The fourth value is 7. The two summaries are 11 and 7.","ordered");
ask("Keep the target fixed","A service contract concerns the population mean waiting time. A small sample is taken from a strongly skewed population. Why is a simple sign test about the median insufficient for this contract?",
  centre,start(7,0),"It addresses a different population quantity","Ask which centre is named in the contract.",
  "A sign test here compares a population median with a specified value.",
  "For a skewed population the mean and median need not coincide. Evidence about one need not settle the other.",
  ["A median always exceeds a mean","It addresses a different population quantity","A sign test requires a normal population","A sample mean cannot be calculated"]);
ask("Identify a parametric option","A small independent random sample comes from a normal population with unknown variance. A laboratory wants to test a specified population mean. Which method directly addresses the claim?",
  centre,start(1,0),"One-sample t-test","Use the stated population shape and the target parameter.",
  "The normal model supports inference on the mean and the standard deviation must be estimated.",
  "The one-sample t-test uses the sample mean and sample standard deviation for this claim.",
  ["Paired sign test","Wilcoxon rank-sum test","One-sample t-test","Independence test on a contingency table"]);
ask("Separate symmetry from normality","Which statement about the shape of a continuous population is correct?",
  centre,start(2,1),"A symmetric population need not be normal","Think of a constant density on a bounded interval.",
  "A continuous uniform density on an interval is symmetric about its midpoint.",
  "It has finite support and a flat density, so symmetry alone does not imply a normal law.",
  ["A symmetric population need not be normal","Every symmetric distribution is normal","Every continuous distribution is symmetric","Only normal populations have medians"]);

section("Keep the signs of deviations",undefined,10,[6,7,9,10],
  "For a single independent random sample from a continuous population, a sign test can test a claim about the median without a symmetry assumption. Let ~m_0~ be the proposed median. For each observation ~X_i~ form ~D_i=X_i-m_0~ and let S count the positive deviations. Under the null each sign has probability one half. Here no observation equals the proposed median.",
  ["A target of 14.5","For readings 10, 13, 17, 19, 24 and 26 the signs relative to 14.5 are negative, negative, positive, positive, positive, positive. Thus ~S=4~. Replacing 26 by 46 changes a distance but leaves S unchanged. A sign test uses which side of the target each observation occupies."]);
ask("Count signs above the target","The readings are 10, 13, 17, 19, 24 and 26. How many positive signs result when testing a median of 14.5?",
  sign,start(4,0),4,"A positive sign means that the reading exceeds 14.5.",
  "The values 10 and 13 fall below the target.",
  "The other four readings exceed it, giving ~S=4~.");
ask("Move the proposed median","For the sample 10, 13, 17, 19, 24 and 26, a second claim gives a median of 18.5. Find the number of positive signs.",
  sign,start(8,0),3,"The observations stay fixed but the reference changes.",
  "Now 10, 13 and 17 all give negative deviations.",
  "Only 19, 24 and 26 exceed the new claim. The count is 3.");
ask("Stretch a positive deviation","A sample's largest observation increases from 26 to 46, with proposed median 14.5 unchanged. By how much does the positive sign count change?",
  sign,start(4,1),0,"Check whether the observation crossed the claim.",
  "The original deviation is positive and the new one is positive too.",
  "No sign has changed, so the change in S is 0.");
ask("Identify the null chance","For an independent observation from a continuous population whose median is the stated value, find the probability of a strictly positive deviation from that value.",
  sign,start(3,0),"1/2","Continuity removes point mass at the stated median.",
  "The median divides the probability into two equal halves.",
  "The probability of an observation strictly above it is one half.");
ask("Choose for a long right tail","A researcher has independent continuous waiting times from a skewed population. The claim concerns a single median and the sample is small. Which method here is suitable?",
  sign,start(4,1),"Single-sample sign test","A symmetry assumption is not justified.",
  "The sign test uses directions relative to the stated median.",
  "It can be used here without assuming a symmetric population. The signed-rank method in this course requires symmetry.",
  ["Single-sample Wilcoxon signed-rank test","Single-sample sign test","Paired sign test","Two-sample rank-sum test"]);

section("Use the order of absolute differences",undefined,11,[11,12,14,15],
  "For a single-sample Wilcoxon signed-rank test in this course, assume independent observations from a continuous symmetric population. Rank the absolute deviations from smallest to largest, with rank 1 for the smallest. Restore each sign. Let P sum the ranks of positive deviations and Q sum the magnitudes of the negative ranks. Use distinct nonzero absolute deviations throughout.",
  ["Six signed deviations","The deviations are −5, 2, −1, 7, 3 and 5.5. Their absolute values in increasing order are 1, 2, 3, 5, 5.5, 7. The signed ranks in original order are −4, 2, −1, 6, 3, 5. Thus ~S=4~, ~P=16~ and ~Q=5~. The check is ~16+5=6(7)/2=21~."]);
ask("Rank by distance","The signed deviations are −5, 2, −1, 7, 3 and 5.5. Find the rank of the absolute deviation belonging to −5.",
  rank,start(4,0),4,"Ignore the sign during the ordering step.",
  "Absolute values smaller than five are 1, 2 and 3.",
  "The next absolute value is 5, which has rank 4.");
ask("Restore the original sign","A deviation of −5 has absolute rank 4. What is its signed rank?",
  rank,start(4,0),-4,"Use the sign of the deviation with its rank.",
  "The distance was the fourth smallest.",
  "The observation lies below the claim, so the signed rank is −4.");
ask("Calculate both rank totals","The signed ranks are −4, 2, −1, 6, 3 and 5. Give the positive rank sum P and the magnitude sum Q for negative ranks, in that order.",
  rank,start(4,0),[16,5],"Both requested sums are nonnegative.",
  "The positive ranks give ~2+6+3+5=16~.",
  "The magnitudes of the negative ranks give ~4+1=5~. The two sums total 21.","ordered");
ask("Change direction without changing distance","A positive deviation with absolute rank 5 becomes negative with the same magnitude. Originally P was 16 and Q was 5. Find the new P and Q in order.",
  rank,start(4,1),[11,10],"Transfer rank 5 from one sum to the other.",
  "No absolute order changes. The new positive total is ~16-5=11~.",
  "The new negative magnitude total is ~5+5=10~. The sum remains 21.","ordered");
ask("Choose a signed-rank analysis","One independent sample comes from a continuous symmetric population. The claim concerns its median. A researcher wants to retain the ordering of distances as well as their signs. Which procedure fits?",
  rank,start(2,0),"Single-sample Wilcoxon signed-rank test","The design has one sample and a reference value.",
  "The symmetry assumption permits the signed-rank method for the stated population.",
  "It uses direction and the ranking of the absolute deviations. A simple sign count would discard the latter.",
  ["Test of independence","Paired sign test","Single-sample Wilcoxon signed-rank test","Wilcoxon rank-sum test"]);

section("Preserve matched observations",undefined,10,[16,17,19],
  "Two measurements on the same person form one pair. Define a difference in a consistent direction, such as after minus before. Test the differences across independent pairs. A paired sign test targets the median difference. A matched-pairs signed-rank test also uses the order of absolute differences and requires symmetry of the difference distribution.",
  ["Five linked measurements","Before values are 14, 11, 18, 13, 20 and after values for the same people are 12, 15, 17, 19, 23.5. After minus before gives −2, 4, −1, 6, 3.5. The median change is 3.5. The separate medians are 14 and 17, whose difference is 3. The two operations answer different questions."]);
ask("Find the paired median","For five people the before values are 14, 11, 18, 13, 20 and the corresponding after values are 12, 15, 17, 19, 23.5. Find the median of after minus before.",
  match,start(2,0),"3.5","Subtract within people before ordering.",
  "The five differences are −2, 4, −1, 6 and 3.5.",
  "Their order is −2, −1, 3.5, 4, 6. The median is 3.5.");
ask("Compare separate medians","For the before sample 14, 11, 18, 13, 20 and after sample 12, 15, 17, 19, 23.5, find the after median minus the before median.",
  match,start(2,0),3,"This question asks for two separate medians.",
  "Ordering the before values gives a median of 14. The after median is 17.",
  "Their difference is ~17-14=3~. This is not necessarily the median of the paired changes.");
ask("Reverse the subtraction","After minus before gives the five differences −2, 4, −1, 6 and 3.5. How many positive differences result from using before minus after?",
  match,start(2,1),2,"Every sign is reversed.",
  "The new differences are 2, −4, 1, −6 and −3.5.",
  "There are two positive differences. A directional alternative must also respect this convention.");
ask("Select a matched procedure","The same participants try two interfaces. Differences are independent across people, continuous and strongly skewed. The question concerns the population median change. Choose an appropriate procedure.",
  match,start(5,0),"Paired sign test","The data are linked and the differences lack symmetry.",
  "Use one difference per participant in the stated direction.",
  "A paired sign test uses the direction of each change without requiring symmetric differences.",
  ["Wilcoxon rank-sum test","Paired sign test","Matched-pairs signed-rank test","Two independent means t-test"]);
ask("Locate the symmetry assumption","To use the Wilcoxon matched-pairs signed-rank procedure in this course, which distribution needs to be symmetric?",
  match,start(3,0),"The population distribution of paired differences","Identify what is ranked after matching.",
  "Each unit supplies one difference. Its sign and absolute rank form the statistic.",
  "The required symmetry concerns these differences. Separate symmetry of each measurement alone does not establish it.",
  ["Only the before measurements","Only the after measurements","The population distribution of paired differences","The participant identifiers"]);

section("Recognise independent groups",undefined,12,[21,22,24,26],
  "With two independent samples there is no natural partner for an observation. For the Wilcoxon rank-sum test, order the combined values and retain their group labels. In this course assume continuous symmetric populations and no tied values. The null hypothesis is identical population distributions. A comparable-shape location model is needed for a simple interpretation as a location shift.",
  ["Two different groups","Group A gives 1, 9.5, 16 and group B gives 3, 7, 11, 19. The pooled order of group labels is A, B, B, A, B, A, B. The ranks of A are 1, 4 and 6, totalling 11. The seven ranks sum to 28, so B has total 17. No pairwise subtraction is justified."]);
ask("Choose between designs","Different people supply measurements for two independent samples from continuous symmetric populations. A researcher wishes to compare the population distributions using ranks. Which method is appropriate?",
  ind,start(4,0),"Wilcoxon rank-sum test","There are two groups and no individual matches.",
  "Combine all observations and rank them while keeping their labels.",
  "The rank-sum procedure compares the positions of the groups without inventing a pairing.",
  ["Wilcoxon rank-sum test","Single-sample sign test","Matched-pairs signed-rank test","Paired sign test"]);
ask("Find the pooled ranks","Group A contains 1, 9.5, 16 and group B contains 3, 7, 11, 19. Give the ranks of the three A observations in increasing order in the combined sample.",
  ind,start(4,0),[1,4,6],"Rank across both groups, starting at one.",
  "The combined increasing order is 1, 3, 7, 9.5, 11, 16, 19.",
  "The A observations occupy positions 1, 4 and 6.","ordered");
ask("Recover the other rank sum","For two independent groups containing seven people altogether, the rank sum of A is 11. With no ties, find the rank sum of B.",
  ind,start(4,0),17,"Every rank belongs to exactly one group.",
  "The sum of ranks 1 to 7 is ~7(8)/2=28~.",
  "The B sum is ~28-11=17~.");
ask("Exchange group labels at the extremes","Among seven combined ranks, A holds ranks 1, 4 and 6. Exchange the labels on ranks 1 and 7. What is the new A rank sum?",
  ind,start(4,1),17,"Only the first and last labels change.",
  "A loses rank 1 and gains rank 7.",
  "The new A total is ~4+6+7=17~.");
ask("State the comparison under the null","For two independent samples, what is the null hypothesis of the Wilcoxon rank-sum test as used here?",
  ind,start(5,0),"The population distributions are identical","The claim concerns the populations generating the observations.",
  "Under the null the groups come from identical distributions, so their labels are exchangeable across pooled ranks.",
  "Exact equality of two observed sample summaries is not required.",
  ["The two sample medians are exactly equal","The population distributions are identical","The samples have the same size","Every rank sum is the same"]);
ask("Interpret a location comparison","Two independent symmetric populations are compared using ranks. What further modelling condition supports interpreting the difference as a shift of location alone?",
  ind,start(6,0),"Comparable shapes and spreads apart from a shift","Consider changes other than a translation of the distribution.",
  "Identical shape and spread apart from a shift make location the feature that differs.",
  "Without that structure the comparison cannot automatically be reduced to a statement about medians alone.",
  ["The two samples must be paired","Every observation must be positive","Comparable shapes and spreads apart from a shift","The observations must be normally distributed"]);
ask("Avoid a false pairing","Two independent samples happen to contain the same number of people. An analyst sorts each sample and subtracts entries in the same position. What is wrong?",
  ind,start(2,0),"Sorting does not create a meaningful match","Pairing is a feature of how the data are collected.",
  "The people occupying corresponding positions have no established link.",
  "Ordering two samples cannot turn them into independent matched pairs. Use an independent-samples procedure.",
  ["Rank 1 must be omitted","Sorting does not create a meaningful match","Equal sample sizes imply identical populations","Every pair must have a positive change"]);

section("Exit check · justify a method in words",undefined,7,[28,29,30],
  "Name the target first. Decide whether the data form one sample, matched pairs or independent groups. Check independence, continuity and the symmetry assumption for the chosen Wilcoxon procedure. Explain which information the statistic will retain.",
  ["A matched timing trial","Six operators use each of two tools. Taking the second time minus the first gives −3, 2, 5, −1, 7 and 4. The differences are independent between operators and assumed continuous and symmetric. A matched-pairs signed-rank test can use signs and ranks. Four changes are positive. The positive rank total is ~2+5+6+4=17~ and the negative magnitude total is ~3+1=4~."]);
ask("Exit · count independent units","Twelve players each perform a task before and after training. Players are independent. How many observations enter a paired sign analysis when every change is nonzero?",
  match,start(3,0),12,"Count the matched changes.",
  "Each player supplies one before and one after value.",
  "The pair gives a single difference. There are twelve independent differences.");
ask("Exit · choose the matched rank test","Each operator completes two tasks. Differences are independent between operators, continuous and symmetric. Their absolute values are distinct. Which non-parametric test uses the ordering of the absolute differences?",
  match,start(2,0),"Wilcoxon matched-pairs signed-rank test","One linked pair belongs to each operator.",
  "The data provide differences with a justified symmetry assumption.",
  "The matched-pairs signed-rank method ranks their absolute values and retains the signs.",
  ["Single-sample sign test on all raw times","Wilcoxon rank-sum test","Wilcoxon matched-pairs signed-rank test","Two independent sign counts"]);
ask("Exit · choose for a skewed sample","An independent continuous sample comes from a long-tailed, asymmetric population. The question asks whether its median exceeds a specified target. Which method here directly tests that claim?",
  sign,start(7,1),"A one-sided single-sample sign test","The target is a median and the alternative is directional.",
  "Count observations above the target. Symmetry has not been established for a signed-rank test.",
  "An unusually large positive sign count supports the stated upper alternative.",
  ["A one-sided single-sample sign test","A signed-rank test assuming symmetry","A rank-sum test between two groups","A paired test with invented matches"]);

export const fsNonparamIntroDeck=assemble(advancedLessons.find(l=>l.id==="fsNonparamIntro")!,groups,cards,{model:centre,seed:start(0,0)},{
  hook:"One unusually long wait changes the mean by four minutes and leaves the median untouched. Which claim are you trying to test?",
  objective:"Choose a procedure using the population target, sample design and shape assumptions, then explain how signs and ranks use the data.",
  success:"I can distinguish a single sample from paired and independent designs, state the symmetry requirement and interpret the signs or ranks.",
  codes:"9231 Further Probability & Statistics · 4.4 Non-parametric tests · Choosing a method",
  homework:"Seven people each try a new route. Changes in journey time, new minus old, are −6, 2, −1, 4, 7, −3 and 5 minutes. Find the median difference and the positive sign count. Calculate both signed-rank totals. Choose a procedure for the median change if symmetry is doubtful, then name a rank procedure if independent continuous symmetric differences are justified.",
  examples,notes:[
    ["Target","A claim about a mean and a claim about a median need separate justification."],
    ["Sign","Use the side of the reference value for each independent observation."],
    ["Signed rank","Order absolute deviations and restore their signs under symmetry."],
    ["Matched data","Subtract within each recorded pair before any ranking."],
    ["Independent data","Rank the combined values and keep the original group labels."]
  ]
});
