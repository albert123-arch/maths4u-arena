import {advancedLessons} from "./public-advanced-lessons";
import type {FSChiPoolingModel} from "./public-fs-combining-categories-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSChiPoolingModel>();
const check="fsRareCheck",upper="fsMergeTail",ends="fsBothEnds",df="fsDegreesLeft",audit="fsAfterPooling";
const start=(...v:number[])=>[...v,0];

section("Check the right column",undefined,10,[1,2,4],
  "Before using a chi-squared approximation in this course, require every final expected frequency to be at least 5. Inspect unrounded expectations. A small observed count does not by itself require a merge. For ordered outcomes join neighbouring classes so that they keep their meaning. Base the grouping on the model and the categories before using discrepancies to judge the fit.",
  ["Two surprising rows","A model gives expected counts 12, 15, 8.5 and 4.5. The observations are 13, 14, 5 and 8. The last group still needs attention even though it contains eight observations. Combining the last two produces observed 13 and expected 13, with all expected counts at least five."]);
ask("Identify a small expectation","Forty outcomes have expected counts 12, 15, 8.5 and 4.5 and observed counts 13, 14, 11 and 2. Which group fails the expected frequency condition? Give its group number.",
  check,start(3,0),4,"Read the model column before the observed column.",
  "Only the final expected count, 4.5, falls below 5.",
  "Group 4 needs combining. The observed count of 2 is incidental to this check.");
ask("Keep a low observed count","In four ordered groups the expectations are 12, 15, 8 and 5. The observed counts are 13, 14, 11 and 2. What grouping is required solely by the frequency condition?",
  check,start(4,0),"No merge is required","Check whether the smallest expectation reaches five.",
  "The smallest expected frequency is exactly 5. The condition includes equality.",
  "The observed 2 can remain. No merge is required by the stated rule.",
  ["Merge groups 3 and 4 because 2 is small","Remove the fourth group","No merge is required","Merge every group with its neighbour"]);
ask("Refuse premature rounding","One category has model probability 0.049 in 100 trials. Calculate its expected frequency before deciding whether to combine it.",
  check,start(3,1),"4.9","Keep the product unrounded.",
  "Calculate ~100(0.049)=4.9~.",
  "The expectation lies below 5. Rounding to the nearest whole count would conceal the issue.");
ask("Find a threshold sample size","Under a specified model the smallest category probability is 0.08. What is the smallest integer total that makes every expectation at least 5?",
  check,start(4,1),63,"Use the least likely category to set the bound.",
  "The requirement is ~0.08N\\ge5~, giving ~N\\ge62.5~.",
  "Use 63. It gives an expectation of 5.04, whereas 62 would give only 4.96.");
ask("Choose meaningful neighbours","Ordered waiting times are grouped as 0–4, 5–9, 10–14 and 15 minutes or more. Only the final expectation is too small, and the third is large enough to combine with it. What is the natural replacement?",
  check,start(0,1),"A single group of 10 minutes or more","Preserve a continuous range of times.",
  "The intervals 10–14 and 15 or more are adjacent for whole-minute readings.",
  "Their union is 10 or more. Joining the two extremes would mix very different waiting times.",
  ["A group below 5 or above 14","A single group of 10 minutes or more","A group of exactly 15","Remove the longest waits"]);

section("Merge both columns and retain the totals",undefined,10,[6,7,9,10],
  "Write a common partition for the observed and expected rows. For two classes A and B add ~O_A+O_B~ and ~E_A+E_B~. Equivalently, add their proposed probabilities before multiplying by N. Check that both new totals equal the original sample size. Recalculate the contribution using the combined counts.",
  ["A five-point scale","For 60 independent ratings the expected counts for scores 1 to 5 are 24, 16, 12, 5 and 3. The observed list is 26, 18, 8, 6 and 2. Combine scores 4 and 5. The final rows are observed 26, 18, 8, 8 and expected 24, 16, 12, 8. Both sums are 60."]);
ask("Rebuild the upper tail","Scores 4 and 5 have observed counts 6 and 2 and expected counts 5 and 3. Give the merged observed and expected counts in that order.",
  upper,start(2,0),[8,8],"Add down each type of count separately.",
  "The observed total is ~6+2=8~.",
  "The expected total is ~5+3=8~. The combined class represents a score of at least four.","ordered");
ask("Add model probabilities","Two adjacent outcomes have model probabilities ~1/12~ and ~1/20~. Find the probability of the combined category.",
  upper,start(2,1),"2/15","The original categories cannot occur together on one trial.",
  "Use a common denominator of 60 to obtain ~5/60+3/60~.",
  "The sum is ~8/60=2/15~. In 60 observations the expected count would be 8.");
ask("Find a missing observation","There are 60 ratings. After grouping, observed counts are 26, 18, an unknown count and 8. Find the missing observation count.",
  upper,start(5,1),8,"Grouping leaves the sample size unchanged.",
  "The known counts sum to 52.",
  "Therefore the remaining count is ~60-52=8~.");
ask("Recalculate the grouped statistic","The observed frequencies are 26, 18, 8 and 8. The expected frequencies are 24, 16, 12 and 8. Find the chi-squared statistic.",
  upper,start(2,1),"7/4","Evaluate four contributions using the final columns.",
  "The sum is ~4/24+4/16+16/12+0~.",
  "In twelfths this becomes ~(2+3+16)/12=21/12=7/4~.");
ask("Move a count inside the tail","One original rating changes from score 4 to score 5. Both scores are included in a single final class. How much does the grouped statistic change if the model stays fixed?",
  upper,start(3,1),0,"Compare what is visible in the final frequency table.",
  "One count leaves score 4 and enters score 5. Their sum stays at eight.",
  "Every final observed and expected count is unchanged, so the change in the grouped statistic is zero.");

section("Check both ends of an ordered scale",undefined,11,[11,12,14,15],
  "A frequency problem at each end may require two distinct mergers. Work along the ordered categories and preserve as much useful detail as the frequency condition permits. If a combined group is still too small, extend it to the next neighbour and check again. Never omit a tail because no observations occurred there.",
  ["Six ordered scores","Use expected counts 2, 4, 14, 12, 5 and 3. At the low end join 1 and 2 to give 6. At the high end join 5 and 6 to give 8. The final expectations 6, 14, 12 and 8 sum to 40. For observed counts 1, 4, 14, 13, 6 and 2 the matching row becomes 5, 14, 13 and 8."]);
ask("Count the original failures","The six expected frequencies are 2, 4, 14, 12, 5 and 3. How many individual expectations initially fail the condition?",
  ends,start(4,0),3,"An expectation of exactly five is acceptable.",
  "The values 2, 4 and 3 are below the threshold.",
  "This makes three small expectations. It need not require three separate mergers.");
ask("Check the first repair","After joining the first two groups the expected list is 6, 14, 12, 5 and 3. How many expectations still need attention?",
  ends,start(4,1),1,"Inspect the opposite end as well.",
  "The new low group has expectation 6. The next three expectations are at least 5.",
  "Only the final expectation of 3 still fails, so one more merge is needed.");
ask("Preserve both observed tails","For observed scores 1 to 6 the counts are 1, 4, 14, 13, 6 and 2. Join scores 1–2 and 5–6. Enter the two new observed tail totals from low to high.",
  ends,start(4,2),[5,8],"Follow the category labels through the grouping.",
  "The low tail contains ~1+4=5~ outcomes.",
  "The high tail contains ~6+2=8~ outcomes. The two middle groups remain separate.","ordered");
ask("Test after both repairs","After grouping, the observed counts are 5, 14, 13 and 8 and the expected counts are 6, 14, 12 and 8. Calculate the statistic.",
  ends,start(4,2),"1/4","Only two discrepancies are nonzero.",
  "The first and third contributions are ~1/6~ and ~1/12~.",
  "Their sum is ~1/4~. Use the four final groups in the subsequent row calculation.");
ask("Extend a very thin tail","An ordered model has expectations 0.8, 1.7, 3.1, 14.4 and 20. Starting at the left, how many original groups must be combined into the first acceptable class?",
  ends,start(1,1),3,"Add expectations until the running total reaches five.",
  "Combining the first two gives only 2.5.",
  "Including the third gives 5.6. The last two expectations are already sufficient, so use three groups in the first class.");

section("Count the remaining degrees of freedom",undefined,10,[16,17,19],
  "For the goodness-of-fit models here, use ~\\nu=k-1-q~, where k counts final classes and q counts model parameters estimated from the data. The subtraction of one accounts for the fixed sample total. A parameter specified in advance is not counted in q. A reference row must be positive.",
  ["A fitted count model","Seven original classes become five after combining two pairs. One rate has been estimated from the observations. Thus ~\\nu=5-1-1=3~. If the rate had been supplied independently as part of the hypothesis, the same grouping would give four degrees of freedom."]);
ask("Use the final number of groups","A fully specified model begins with six groups. Two disjoint adjacent pairs are combined, leaving four final classes. Find the degrees of freedom.",
  df,start(2,0),3,"Each merger of two groups into one reduces the class count by one.",
  "There are ~6-2=4~ final groups. No parameter was estimated.",
  "The fixed total removes one degree, leaving ~4-1=3~.");
ask("Deduct an estimated rate","Five final categories are used to test a count model whose single rate was estimated from the sample. Give the reference row.",
  df,start(3,1),3,"Distinguish the total constraint from estimating a parameter.",
  "The five categories first give four independent counts.",
  "One estimated rate reduces the reference row to ~5-1-1=3~.");
ask("Count fitted location and spread","A normal model is fitted by estimating both its mean and its variance. Seven final categories remain after grouping. Find the degrees of freedom.",
  df,start(5,2),4,"Count the fitted numerical parameters.",
  "The model uses two fitted parameters and there is one fixed total.",
  "The degrees of freedom are ~7-1-2=4~.");
ask("Detect an unusable test","Three final groups remain and two parameters were estimated from the observations. Which conclusion follows?",
  df,start(1,2),"There is no positive reference row","Compute the proposed degrees of freedom before looking at a table.",
  "The calculation gives ~3-1-2=0~.",
  "The intended test cannot proceed. Reassess the information or collect suitable further data. Combining more classes cannot restore degrees of freedom.",
  ["Use row 1 automatically","There is no positive reference row","Use row 3 because three classes remain","The model fits perfectly"]);
ask("Recover the group count","A goodness-of-fit analysis uses reference row 6 after estimating two parameters. How many final categories were used?",
  df,start(7,2),9,"Reverse the degrees-of-freedom equation.",
  "Solve ~6=k-1-2~.",
  "Add three to obtain ~k=9~ final categories.");

section("Recompute contributions and interpret the loss",undefined,12,[21,22,24,26],
  "Merging can hide disagreements inside the new group. In general ~((O_A+O_B)-(E_A+E_B))^2/(E_A+E_B)~ differs from the sum of the two old contributions. Opposite discrepancies can cancel. Keep the grouping justifiable from the categories and expected frequencies. Avoid searching for a partition that favours a desired conclusion.",
  ["An offsetting tail","For counts 2 and at least 3, the expected values are 6 and 4 while the observed values are 9 and 1. The separate contributions would sum to ~9/6+9/4=3.75~. After the required merge the observed and expected totals are both 10. The combined contribution is zero. The grouped test cannot distinguish how these ten observations split inside the tail."]);
ask("Inspect the proposed tail","A model for event counts 0, 1, 2 and at least 3 predicts 30, 20, 6 and 4 observations. Which two groups should be joined to repair the upper tail?",
  audit,start(6,1),"2 and at least 3","Use the nearest category next to the failing end.",
  "The expectation 4 falls below 5. The next lower class is exactly two events.",
  "Joining them creates a category of two or more with expectation 10.",
  ["0 and 1","0 and at least 3","2 and at least 3","1 and at least 3"]);
ask("Find the contribution before grouping","The last two observed counts are 9 and 1 and the corresponding expectations are 6 and 4. Find the sum of their separate contributions for comparison only.",
  audit,start(6,1),"15/4","The two discrepancies have opposite signs.",
  "Calculate ~3^2/6+(-3)^2/4~.",
  "The sum is ~1.5+2.25=3.75~. The expectation of 4 prevents using this split in the final test.");
ask("Recalculate after grouping","The observed counts 9 and 1 and expected counts 6 and 4 are merged into one group. Find its contribution to the final statistic.",
  audit,start(6,0),0,"Sum the counts before squaring any discrepancy.",
  "The merged observed and expected frequencies are both 10.",
  "The new contribution is ~(10-10)^2/10=0~. The original separate terms are discarded.");
ask("Use the surviving discrepancies","For a specified model, the grouped observations are 38, 12 and 10 against predictions 30, 20 and 10. Find the exact chi-squared statistic.",
  audit,start(6,0),"16/3","Ignore within-group detail once the categories have been fixed.",
  "The surviving differences are +8, −8 and 0.",
  "Thus ~X^2=64/30+64/20=16/3~.");
ask("Identify a misleading comparison","The grouped statistic is ~16/3~ on row 2 and the 5% cut is 5.991. A student adds a further 3.75 for the old tail categories. Which assessment is valid?",
  audit,start(6,0),"Use only the grouped statistic and do not reject","The two versions of the tail refer to the same observations.",
  "The grouped calculation already includes the merged tail. Its contribution is zero.",
  "Adding 3.75 would reuse obsolete groups. The final statistic is about 5.333, below 5.991.",
  ["Add 3.75 and reject","Use only the grouped statistic and do not reject","Ignore the whole tail and reduce the total","Raise the degrees of freedom by two"]);
ask("Explain information loss","A grouped model predicts the total number of outcomes of two or more very well. What can the grouped test establish about the division between exactly two and at least three?",
  audit,start(5,0),"It cannot check that internal split separately","Look at which counts still appear in the final calculation.",
  "The statistic retains only the total in the combined class.",
  "Several different splits give the same total and therefore the same grouped contribution. Agreement of the total cannot establish the original split.",
  ["The split must be exact","Both original discrepancies must vanish","It cannot check that internal split separately","The estimated parameters are now known"]);
ask("Defend a grouping choice","An analyst tries many mergers and reports only the one giving the smallest statistic. Why is that procedure questionable?",
  audit,start(7,1),"The chosen grouping depends on the observed discrepancies","Identify the information used to set the rule.",
  "The reference test assumes a defensible grouping informed by category meaning and expected counts.",
  "Selecting the most favourable discrepancy after inspection can conceal poor fit and invalidate the intended comparison.",
  ["All adjacent mergers are forbidden","Every test must use the original categories","The chosen grouping depends on the observed discrepancies","A smaller statistic always requires fewer observations"]);

section("Submit a defensible grouped test",undefined,7,[28,29,30],
  "State which groups are combined and why. Show both revised rows, verify their totals, confirm the smallest expectation and count the final degrees of freedom. Use the revised statistic with the correct upper-tail boundary and qualify the conclusion by the grouping used.",
  ["One last check","In an ordered model the expected counts 18, 12, 7 and 3 are compared with 21, 9, 6 and 4. Join the final two in both rows. The statistic is ~9/18+9/12=1.25~. With three final groups and no fitted parameters, use row 2. Since 1.25 is below 5.991, there is insufficient evidence against the grouped model at 5%."]);
ask("Exit · repair the model","A specified ordered model has expected counts 30, 20, 6 and 4 and observations 40, 10, 9 and 1. After joining the last two groups, give the final number of groups and degrees of freedom in that order.",
  audit,start(8,1),[3,2],"One adjacent pair becomes one group.",
  "The expected counts become 30, 20 and 10. All reach five.",
  "There are three groups and no parameters were fitted, so ~\\nu=3-1=2~.","ordered");
ask("Exit · calculate the new statistic","The final observed row is 40, 10, 10. Its expected row is 30, 20, 10. Find the exact statistic.",
  audit,start(8,0),"25/3","Only the first two groups contribute.",
  "Their contributions are ~100/30~ and ~100/20~.",
  "The sum is ~10/3+5=25/3~.");
ask("Exit · report the discrepancy","A grouped goodness-of-fit test on two degrees of freedom gives ~X^2=25/3~. The 5% upper value is 5.991. Which report is justified?",
  audit,start(8,0),"Evidence against the proposed grouped probabilities","Use the upper tail and the final category definition.",
  "The observed statistic is about 8.333, above 5.991.",
  "Reject at 5%. The grouped data provide evidence against the model. They cannot locate a discrepancy within the combined tail.",
  ["The combined tail alone caused rejection","The proposed model is proved correct","Evidence against the proposed grouped probabilities","Every original cell must be reported separately"]);

export const fsChiPoolingDeck=assemble(advancedLessons.find(l=>l.id==="fsChiPooling")!,groups,cards,{model:check,seed:start(3,0)},{
  hook:"Two small categories each seem far from their predictions. How can they make a combined contribution of zero?",
  objective:"Combine adjacent categories consistently, preserve observations and probability, and choose the reference row after grouping and fitting.",
  success:"I can justify each merge, rebuild both frequency rows and explain what the grouped test no longer checks.",
  codes:"9231 Further Probability & Statistics · 4.3 Chi-squared tests · Combining categories",
  homework:"Six ordered categories have observed counts 2, 6, 13, 16, 2, 1 and expected counts 3, 4, 15, 12, 4, 2. Combine adjacent categories at each end and show the final rows. Calculate the new statistic. One model parameter was estimated. Use the correct row and the 5% upper cut of 5.991 to report the result.",
  examples,notes:[
    ["Condition","Inspect unrounded expected counts in every final class."],
    ["Grouping","Join meaningful neighbours and use identical partitions for both rows."],
    ["Totals","Retain all observations, including categories with zero observed count."],
    ["Reference","Subtract the fixed total constraint and any fitted parameters."],
    ["Information","Recompute contributions without counting the same tail twice."]
  ]
});
