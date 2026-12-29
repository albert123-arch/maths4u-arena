import {advancedLessons} from "./public-advanced-lessons";
import type {FSNonparamPairedSignModel} from "./public-fs-paired-sign-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSNonparamPairedSignModel>();
const pairs="fsPairSignCount",exact="fsPairExact",upper="fsUpperHalfStep",lower="fsLowerHalfStep",two="fsPairedTwoSides";
const start=(...v:number[])=>[...v,0];

section("Define one difference per pair",undefined,10,[1,2,4],
  "A paired experiment measures the same individual twice or uses deliberately matched units. Write the difference in one consistent direction. Let ~m_D~ be the population median difference. Under ~H_0:m_D=0~ each independent continuous difference is equally likely to be positive or negative. No differences are zero here. The sign test does not require symmetry.",
  ["Scores before and after training","Eight people give before scores 30, 18, 20, 25, 17, 22, 27, 21. Their corresponding after scores are 33, 25, 19, 29, 19, 27, 33, 21.5. With after minus before the changes are 3, 7, −1, 4, 2, 5, 6, 0.5. Seven are positive, so the observed count is 7 out of eight pairs."]);
ask("Choose the experimental unit","Eight people provide one before and one after score each. The people are independent and there are no zero changes. What is the binomial sample size for a paired sign test?",
  pairs,start(4,0),8,"Count the independent paired differences.",
  "The sixteen scores consist of eight linked pairs.",
  "One sign comes from each person, giving eight independent signs.");
ask("Calculate a change with its sign","One trainee scores 20 before and 19 after. For D defined as after minus before, find the observed difference.",
  pairs,start(4,0),-1,"Respect the order in the definition.",
  "Use the later reading as the first term.",
  "The difference is ~19-20=-1~, giving a negative sign.");
ask("State the target precisely","A training study asks whether the typical score increases. The chosen procedure tests a median and D is after minus before. Which alternative is correct?",
  pairs,start(4,0),"The population median of D is positive","Use the paired differences as the variable of interest.",
  "Improvement means the after score exceeds the before score.",
  "The upper alternative is ~m_D>0~. It concerns the population of changes.",
  ["The before and after sample means are equal","The population median of D is positive","The population median of D is negative","Every participant must improve"]);
ask("Count positive changes","With after minus before the eight changes are 3, 7, −1, 4, 2, 5, 6 and 0.5. Find the positive sign count.",
  pairs,start(4,0),7,"A small positive change counts once.",
  "Only the third person has a negative change.",
  "Seven differences are above zero, so ~s=7~.");
ask("Reverse the sign convention","Seven of eight changes are positive using after minus before. If the definition becomes before minus after, give the new number of positives followed by the number of negatives.",
  pairs,start(4,1),[1,7],"No changes are zero.",
  "Each previous positive changes sign. The one previous negative becomes positive.",
  "The new counts are 1 and 7. The claim about an improvement must now use the lower direction.","ordered");

section("Use exact tails for small samples",undefined,10,[6,7,9,10],
  "For n independent pairs the positive count under the null follows ~\\mathrm{B}(n,1/2)~. Count the observed value and every more extreme outcome in the planned direction. If the alternative concerns any change, include equally extreme counts at both ends. The alternative is chosen before inspecting the signs.",
  ["Two designs for the same users","Nine of ten independent users give a higher score to the new design. Defining D as new minus old, the upper alternative is ~m_D>0~. Under the null there are ~2^{10}=1024~ equally likely sign patterns. The probability of at least nine positives is ~(10+1)/1024=11/1024~. This is below 5%, giving evidence of improvement. A two-sided question would give ~22/1024~."]);
ask("Check the paired null law","Ten users each score both designs. Define D as new minus old. Which assumption supports a paired sign test of a zero median difference?",
  exact,start(7,0),"The differences are continuous and independent across users","Identify which observations may be linked.",
  "The two ratings for one user form a deliberate pair.",
  "Differences for different users should be independent. Continuity with null median zero gives equal probabilities for the two signs.",
  ["The two scores of one user must be independent","The differences are continuous and independent across users","Every change has the same size","The differences must be normally distributed"]);
ask("Find the exact upper p-value","For ten pairs, nine values of new minus old are positive. Under a zero median difference find the exact upper-tail p-value.",
  exact,start(7,0),"11/1024","Allow nine or ten positive differences.",
  "Ten sign patterns have nine positives and one has ten.",
  "Divide by ~2^{10}~ to obtain ~11/1024~.");
ask("Check the same increase after reversing","Old minus new is positive for one of the ten users. The claim remains that the new design scores higher. Which event gives the p-value with this new sign convention?",
  exact,start(7,0),"At most one positive difference","The alternative is now a negative median difference.",
  "Higher new scores tend to give fewer positive values of old minus new.",
  "Use ~P(S\\le1)~. By symmetry this is the original upper probability for nine or more positives.",
  ["At least one positive difference","Exactly nine positives","At most one positive difference","At most nine positives"]);
ask("Test for any difference","Ten independent paired differences contain nine positives. For a two-sided test of a zero median difference, find the exact p-value.",
  exact,start(7,1),"11/512","Use the reflected tail as well as the observed tail.",
  "Both tails contain eleven of the 1024 sign patterns.",
  "The total probability is ~22/1024=11/512~.");
ask("Check a less extreme result","A new group of ten users gives eight positive and two negative changes. For a two-sided sign test find the exact p-value.",
  exact,start(6,1),"7/64","The equally extreme tails run through counts 2 and 8.",
  "The lower tail has ~1+10+45=56~ patterns and the upper tail has the same number.",
  "The probability is ~112/1024=7/64~. This exceeds the 5% level.");

section("Approximate an inclusive upper tail",undefined,11,[11,12,14,15],
  "For a sufficiently large sample the sign count under the null can be approximated by ~Y\\sim\\mathrm{N}(n/2,n/4)~. The second parameter is the variance. Check that both expected sign counts are large. Each integer s occupies a unit interval on the continuous scale. To include s in an upper tail, start at ~s-0.5~.",
  ["Sixty-four paired runs","A new setting gives higher output on 39 of 64 independent pairs of runs. Both expected sign counts are 32. The approximating normal law has mean 32 and standard deviation 4. For an increase use ~P(Y>38.5)~ with ~z=(38.5-32)/4=1.625~. The approximate p-value is 0.05208. There is insufficient evidence of an increase at 5%. Missing the correction would give about 0.04006 and reverse this decision."]);
ask("Find the normal parameters","In a paired sign test with 64 independent differences, give the mean and variance of the approximating normal law under the null, in order.",
  upper,start(4,0),[32,16],"Use a fair binomial count.",
  "The mean is ~64(1/2)=32~.",
  "The variance is ~64(1/2)(1/2)=16~. Its square root is 4.","ordered");
ask("Keep the entire first bar","The upper-tail event is ~S\\ge39~. What lower boundary should be used in the continuous normal approximation?",
  upper,start(4,0),"38.5","The unit interval for 39 starts half a unit earlier.",
  "All of the bar centred at 39 must be included.",
  "Use ~39-0.5=38.5~ as the lower limit.");
ask("Standardise the corrected boundary","The approximating normal law has mean 32 and variance 16. Calculate the z-value for the upper-tail boundary 38.5.",
  upper,start(4,0),"1.625","Convert variance to standard deviation.",
  "The scaled displacement is ~(38.5-32)/4~.",
  "This equals ~6.5/4=1.625~.");
ask("Use the upper normal area","For a corrected upper cut of 1.625 standard deviations above the mean, use ~\\Phi(1.625)=0.94792~. Find the approximate p-value using the given figure.",
  upper,start(4,0),"0.05208","The tabulated value is the area on the left.",
  "The upper area is ~1-\\Phi(1.625)~.",
  "Subtract ~1-0.94792=0.05208~.");
ask("Check the effect of omitting the correction","An upper sign test with 64 pairs gives a corrected normal probability of 0.05208 and an uncorrected one of 0.04006. A corrected approximation was requested. What is the 5% decision?",
  upper,start(4,1),"Do not reject using the corrected probability","The correction accounts for the complete observed count.",
  "The requested method uses 0.05208. It lies above 0.05.",
  "Do not reject the zero median difference at 5%. The smaller value came from cutting through the observed bar.",
  ["Reject using whichever probability is smaller","Do not reject using the corrected probability","Average the two values","Reject because the positive count exceeds half"]);

section("Approximate a lower tail and check its reflection",undefined,10,[16,17,19],
  "A lower event ~S\\le s~ includes the entire bar centred at s. End the normal area at ~s+0.5~. If all differences are reversed, the new positive count is ~n-s~. Reverse the alternative too. The corrected event now occupies the opposite side of the normal curve with the same probability.",
  ["A faster process","In 100 independent matched jobs, new time minus old time is positive 40 times. For a reduction test ~H_1:m_D<0~. Use a normal law with mean 50 and standard deviation 5. The boundary is 40.5, giving ~z=-1.9~ and approximate lower probability 0.02872. This is evidence of a reduction at 5%. Reversing the differences gives 60 positives and an upper cut of 59.5."]);
ask("Choose the time direction","For new time minus old time, 40 differences are positive in 100 independent pairs. The claim is a reduction in time. Which event should be approximated?",
  lower,start(5,0),"S at most 40","Faster jobs give negative differences.",
  "A smaller median time change tends to produce fewer positives.",
  "Use the lower event ~S\\le40~, including the observation.",
  ["S at least 40","S at most 40","S exactly 40","S at least 50"]);
ask("Place the upper edge of a lower event","For the event ~S\\le40~ give the corrected normal boundary.",
  lower,start(5,0),"40.5","Keep the whole interval centred at 40.",
  "The continuous interval representing 40 extends from 39.5 to 40.5.",
  "The lower tail must end at 40.5.");
ask("Find the negative z-value","With 100 independent fair signs, the lower-tail normal boundary is 40.5. Find the standardised value.",
  lower,start(5,0),"-1.9","The standard deviation is the square root of 25.",
  "The normal mean is 50 and the standard deviation is 5.",
  "The result is ~(40.5-50)/5=-1.9~.");
ask("Reverse both the count and event","After reversing every difference there are 60 positives out of 100 and the claim now requires an upper tail. Give the corrected boundary followed by its z-value.",
  lower,start(5,1),[59.5,1.9],"Use the lower edge of the bar at 60.",
  "The corrected boundary is ~60-0.5=59.5~.",
  "Standardising gives ~(59.5-50)/5=1.9~. Its upper area equals the previous lower area.","ordered");
ask("Use the actual unit of inference","A corrected lower-tail test of the paired time changes gives an approximate p-value of 0.02872. Which statement is justified at 5%?",
  lower,start(5,0),"There is evidence that the population median paired change is negative","The differences are new time minus old time.",
  "The probability is below 0.05, so reject the zero median difference.",
  "The evidence concerns the population median of the paired changes. Some individual jobs may still be slower.",
  ["Every job is faster","The mean time must decrease by 2.872%","There is evidence that the population median paired change is negative","The difference of the population means is known"]);

section("Compare a planned increase with a two-sided change",undefined,12,[21,22,24,26],
  "For a two-sided sign test, identify equally extreme counts on both sides of the binomial centre. Apply the half-unit correction towards the centre at both cutoffs. Add the equal normal tail areas, with total probability at most one. Compare that probability with the planned significance level.",
  ["Two questions for 100 pairs","There are 59 positive differences. For a planned increase, the corrected upper boundary is 58.5, giving ~z=1.7~ and a p-value of about 0.04457. For any change, the equally extreme lower counts are at most 41. The corrected boundaries are 41.5 and 58.5. The two-sided probability is about 0.08913, using unrounded areas. At 5% only the directional test rejects."]);
ask("Find the reflected count","Among 100 paired observations there are 59 positive changes. What lower count is equally far from the null centre?",
  two,start(3,1),41,"Reflect about 50.",
  "The observed count is nine above 50.",
  "The reflected count is nine below 50, which is 41.");
ask("Correct both sides","For a two-sided test the extreme events are ~S\\le41~ and ~S\\ge59~. Give the corrected boundaries in increasing order.",
  two,start(3,1),[41.5,58.5],"Both corrections move towards the centre.",
  "The left tail ends at ~41+0.5=41.5~.",
  "The right tail starts at ~59-0.5=58.5~.","ordered");
ask("Use a given cumulative entry","For a two-sided corrected test the positive standardised cut is 1.7. Use ~\\Phi(1.7)=0.955435~ to find the total probability to five decimal places.",
  two,start(3,1),"0.08913","Double the upper area, keeping all supplied digits.",
  "One tail has probability ~1-0.955435=0.044565~.",
  "The combined area is ~2(0.044565)=0.08913~.","precision");
ask("Keep the planned question","For a sample of 100 pairs, testing a positive median difference would give 0.04457 and testing any nonzero median difference gives 0.08913. The study asked about any change. What is the 5% decision?",
  two,start(3,1),"Do not reject using the two-sided result","The original question does not specify an increase.",
  "A change in either direction requires both tails.",
  "The two-sided probability 0.08913 exceeds 0.05, so evidence of a change is insufficient.",
  ["Reject using the upper result","Do not reject using the two-sided result","Reject whenever the upper count exceeds 50","Choose the smaller probability after viewing the data"]);
ask("Find the first upper count by approximation","For 100 pairs, use a corrected upper 5% normal test with critical z-value 1.645. Find the smallest positive sign count giving rejection.",
  two,start(3,0),59,"The continuous boundary for count s is s minus one half.",
  "Require ~(s-0.5-50)/5>1.645~, giving ~s>58.725~.",
  "The first integer is 59. Its corrected z-value is 1.7.");
ask("Find the first two-sided upper count","For 100 fair signs, a corrected two-sided 5% test uses the positive critical z-value 1.96. Find the first count above 50 entering the rejection region.",
  two,start(5,1),61,"The positive edge must exceed 1.96 standard deviations.",
  "Solve ~(s-0.5-50)/5>1.96~ to get ~s>60.3~.",
  "The first integer in the upper region is 61.");
ask("Protect independent pairs","A study takes 100 paired measurements but they come from ten operators each repeating the same task ten times. What condition needs checking before using a binomial model for 100 signs?",
  pairs,start(2,0),"Independence of the changes across repeated pairs","Dependence may remain within an operator.",
  "Repeated changes made by one operator may be related through the operator's habits.",
  "The number of recorded pairs alone does not establish 100 independent signs.",
  ["The raw scores are whole numbers","All changes have the same magnitude","Independence of the changes across repeated pairs","The mean difference is exactly zero"]);

section("Exit check · justify the approximation",undefined,7,[28,29,30],
  "State the orientation, the null median difference and the alternative. Use the number of independent pairs and check both expected sign counts. Show the corrected boundary and the normal comparison. Finish with a statement about the paired change.",
  ["A larger improvement count","In 64 pairs there are 40 positive differences. Under the null both expected sign counts are 32. The corrected upper event starts at 39.5. The normal standardisation gives ~(39.5-32)/4=1.875~. The approximate upper area is 0.0304, providing evidence of a positive median change at 5%."]);
ask("Exit · select the scale","In 100 independent paired differences with null median zero, find the standard deviation of the approximating normal law for the number of positives.",
  two,start(5,1),5,"Start with the binomial variance.",
  "The variance is ~100(0.5)(0.5)=25~.",
  "The standard deviation is five.");
ask("Exit · standardise a count","A two-sided test on 100 pairs observes 61 positives. Find the positive corrected z-value.",
  two,start(5,1),"2.1","Apply the upper-tail correction first.",
  "For at least 61 the corrected edge is 60.5.",
  "The value is ~(60.5-50)/5=2.1~.");
ask("Exit · evaluate the evidence","There are 61 positive changes out of 100 independent pairs. A corrected normal calculation gives an upper probability of 0.017864. The test concerns any change in the median difference. What follows at 5%?",
  two,start(5,1),"There is evidence of a nonzero median paired difference","Include the matching left tail.",
  "The approximate two-sided probability is ~2(0.017864)=0.035728~.",
  "This is below 0.05. Reject the null value of zero for the median paired change.",
  ["The difference is zero with probability 0.035728","There is evidence of a nonzero median paired difference","Every individual improved","The changes must be normally distributed"]);

export const fsNonparamPairedSignDeck=assemble(advancedLessons.find(l=>l.id==="fsNonparamPairedSign")!,groups,cards,{model:pairs,seed:start(4,0)},{
  hook:"A new procedure is faster on 60 of 100 matched jobs. How can the same evidence appear as a count of either 40 or 60 positive differences?",
  objective:"Form matched differences, use exact binomial tails and apply the appropriate continuity correction to a normal approximation.",
  success:"I can reverse a sign convention consistently and explain how a half-unit correction can affect a decision.",
  codes:"9231 Further Probability & Statistics · 4.4 Non-parametric tests · Paired signs and normal approximations",
  homework:"Eighty-one independent matched tasks have new time minus old time positive on 32 occasions. The alternative is a reduction. State both hypotheses and the sign-count null law. Use a corrected normal approximation to calculate the lower-tail probability. Report the 5% decision and explain what happens if the subtraction is reversed.",
  examples,notes:[
    ["Direction","Use one consistent definition of the paired change throughout."],
    ["Pairs","Base n on independent differences and check both expected sign counts."],
    ["Exact","Include the observed count in a binomial tail."],
    ["Correction","Start an upper tail half a unit below s or end a lower tail half a unit above s."],
    ["Interpretation","The conclusion concerns the population median paired difference."]
  ]
});
