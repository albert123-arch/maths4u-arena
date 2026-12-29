import {advancedLessons} from "./public-advanced-lessons";
import type {FSNonparamSignModel} from "./public-fs-single-sample-sign-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSNonparamSignModel>();
const count="fsOneMedian",upper="fsUpperExact",tail="fsSignedDirection",two="fsDoubleCount",size="fsExactSize";
const start=(...v:number[])=>[...v,0];

section("Set the claim and count signs",undefined,10,[1,2,4],
  "Let m denote the population median and ~m_0~ a proposed value. Start with an independent random sample from a continuous population. The null hypothesis is ~m=m_0~. Decide in advance whether the alternative is higher, lower or different. For each reading above the claim record a positive sign. Let S be the random number of positives and s its observed value. No reading equals the claim in these problems.",
  ["A drying-time trial","For drying times 8, 11, 12, 13, 15, 16, 18, 20 minutes, seven exceed 10.5. To investigate an increase from 10.5 use ~H_0:m=10.5~ and ~H_1:m>10.5~. Under the null each independent time is equally likely to fall on either side. Thus ~S\\sim\\mathrm{B}(8,0.5)~. The observation is ~s=7~."]);
ask("Set up a directional question","A maker asks whether the population median drying time m now exceeds 10.5 minutes. Which alternative hypothesis matches the question?",
  count,start(0,0),"m > 10.5","Choose a statement about the population median.",
  "The null hypothesis uses the reference value 10.5.",
  "An increase in the median means ~m>10.5~. Large positive counts support this alternative.",
  ["m = 10.5","m > 10.5","m < 10.5","The sample mean is 10.5"]);
ask("Count the observed signs","An independent sample contains 8, 11, 12, 13, 15, 16, 18 and 20. With a proposed median of 10.5, how many positive signs are observed?",
  count,start(0,0),7,"Compare each reading with 10.5.",
  "Only the reading of 8 is below the reference value.",
  "The seven remaining readings are above it, giving ~s=7~.");
ask("Find the reference probability","For a continuous population with median 10.5, what is the null probability that one randomly selected reading exceeds 10.5?",
  count,start(0,0),"1/2","A continuous variable has zero probability at the boundary.",
  "The median has half the probability on each side.",
  "The probability of a strictly positive deviation is ~1/2~.");
ask("Apply the null distribution","Eight independent observations give seven positive signs. Under the null, each sign is positive with probability one half. Find the mean and variance of S in that order.",
  count,start(0,0),[4,2],"Use the binomial parameters, not the proportion observed.",
  "Under the null, ~S\\sim\\mathrm{B}(8,1/2)~, giving mean ~8/2=4~.",
  "The variance is ~8(1/2)(1/2)=2~.","ordered");
ask("Separate data and hypothesis","A sample gives seven positives out of eight. Why should the binomial probability used in the null calculation remain one half?",
  count,start(0,1),"The probability comes from the hypothesised median","The count is being compared with a reference model.",
  "The null value divides the probability of a continuous observation into two equal parts.",
  "Using the observed fraction instead would change the reference model being tested.",
  ["The probability comes from the hypothesised median","Every sample contains equal signs","The distribution must be symmetric","Positive signs are always more likely"]);

section("Include the observation in an upper tail",undefined,10,[6,7,9,10],
  "For an upper alternative the exact p-value is ~P(S\\ge s)~. Include s and all larger counts through n. A cumulative table can give this as ~1-P(S\\le s-1)~. With success probability one half the ~2^n~ sign patterns are equally likely. Exactly k positives occur in ~\\binom nk~ patterns.",
  ["A close 5% comparison","In ten trials the positive count is eight. For an increase, include counts 8, 9 and 10. The p-value is ~(45+10+1)/1024=7/128\\approx0.05469~. This is above 0.05, so there is insufficient evidence of an increase. The single probability ~45/1024~ is smaller than 0.05 and would give a misleading decision on its own."]);
ask("Count the patterns with eight positives","How many distinct sequences of ten signs contain exactly eight positives?",
  upper,start(6,0),45,"Choose the two negative positions.",
  "The negative signs can occupy any two distinct positions.",
  "The number of choices is ~\\binom{10}{2}=45~.");
ask("Count the upper tail","Ten observations give eight positives. Under the null law ~\\mathrm{B}(10,0.5)~, find the exact probability of eight or more positives.",
  upper,start(6,0),"7/128","Include all three allowed counts.",
  "The numerator is ~\\binom{10}{8}+\\binom{10}{9}+\\binom{10}{10}=56~.",
  "There are ~2^{10}=1024~ equally likely patterns. The probability is ~56/1024=7/128~.");
ask("Choose a cumulative entry","To obtain ~P(S\\ge8)~ by subtracting a lower cumulative probability from one, what is the largest value of S in the lower event?",
  upper,start(6,0),7,"The two events must partition the possible counts.",
  "The complement consists of all counts strictly below eight.",
  "For integer counts the last of these is seven. Use ~1-P(S\\le7)~.");
ask("Make the upper decision","A sign test for a higher median gives exact p-value ~7/128~. What is the decision at 5%?",
  upper,start(6,0),"Do not reject the stated median at 5%","Compare the full tail with the level.",
  "The exact value is 0.0546875. It exceeds 0.05.",
  "There is insufficient evidence for a higher population median at this level.",
  ["Reject because 8 is greater than 5","Do not reject the stated median at 5%","The null median is certainly true","Use the probability of exactly eight positives instead"]);
ask("Add one more positive","Nine positives are observed among ten independent readings. For an upper alternative find the exact p-value.",
  upper,start(7,0),"11/1024","Keep nine and ten in the upper event.",
  "The two counts occur in ~10+1=11~ sign patterns.",
  "Divide by 1024. The result ~11/1024~ is below 0.05 but above 0.01.");

section("Use the alternative even when the data disagree",undefined,11,[11,12,14,15],
  "For ~H_1:m<m_0~ a small positive count supports the claim and the p-value is ~P(S\\le s)~. If the chosen alternative is an increase, the p-value is still the upper tail even when the observation is unusually low. The direction is part of the question, not a choice made to minimise the p-value.",
  ["A claim of faster service","Among eight independent service times only one exceeds the stated median. For a reduction, ~P(S\\le1)=(1+8)/256=9/256~. This is below 5%, giving evidence of a lower median. If the original question had instead asked about an increase, the upper p-value would be ~1-P(S=0)=255/256~."]);
ask("Choose the correct end","A service claims its median repair time is below 30 minutes. S counts the number above 30. Which observations favour this claim?",
  tail,start(1,0),"Small values of S","Translate shorter times into signs.",
  "A repair time below 30 gives a negative sign.",
  "A lower median tends to produce fewer positive signs, so a lower tail is needed.",
  ["Large values of S","Small values of S","Only S equal to its mean","Only the largest repair time"]);
ask("Compute an inclusive lower tail","For ~S\\sim\\mathrm{B}(8,1/2)~, find ~P(S\\le1)~ exactly.",
  tail,start(1,0),"9/256","Include the all-negative outcome.",
  "Zero positives give one pattern and one positive gives eight.",
  "The probability is ~(1+8)/2^8=9/256~.");
ask("Keep the original upper claim","The stated alternative is that a median has increased. Only one of eight readings exceeds the reference value. Find the exact one-sided p-value.",
  tail,start(1,1),"255/256","The observation opposes the claim, so expect a large upper probability.",
  "Use ~P(S\\ge1)~ since larger counts would favour the alternative.",
  "Only zero is excluded. The p-value is ~1-1/256=255/256~.");
ask("Compare both inclusive tails","For eight fair signs and observed count 2, the lower probability is ~37/256~ and the upper probability is ~247/256~. By how much does their sum exceed one?",
  tail,start(2,0),"7/64","The observed value lies in both events.",
  "The sum exceeds one by ~P(S=2)~.",
  "That probability is ~\\binom82/256=28/256=7/64~.");
ask("Check a directional report","A researcher planned to test for an increase. The count is low and the lower tail is 0.035. The researcher now claims a significant decrease at the original one-sided 5% level. What went wrong?",
  tail,start(1,1),"The direction was selected after seeing the result","The planned alternative determines the rejection region.",
  "A low count gives no evidence for the planned increase.",
  "Changing the alternative after inspecting the data does not retain the planned one-sided test. A question about either direction needs a two-sided procedure.",
  ["One-sided tests are never valid","A low sign count always proves an increase","The direction was selected after seeing the result","The binomial probability must equal the observed proportion"]);

section("Use two equally extreme tails",undefined,10,[16,17,19],
  "For a two-sided alternative ~m\\ne m_0~, count outcomes at least as far from ~n/2~ as the observed count. With the symmetric null law use ~u=\\min(s,n-s)~ and ~p=\\min(1,2P(S\\le u))~. The cap of one handles the overlapping central case.",
  ["A change in either direction","Among twelve readings there are two positives. Equally extreme counts are 0, 1, 2 and 10, 11, 12. Each tail contains ~1+12+66=79~ patterns out of 4096. Thus ~p=158/4096=79/2048\\approx0.03857~. Reject the stated median at 5%, with the observed direction towards a decrease."]);
ask("Reflect the observed count","In a two-sided sign test twelve observations give two positives. Which count is equally far from the null centre on the opposite side?",
  two,start(2,0),10,"The centre is six.",
  "Two is four below six.",
  "Four above six is ten. The reflection is also ~12-2=10~.");
ask("Count one extreme tail","For twelve observations, how many sign patterns have at most two positives?",
  two,start(2,0),79,"Add the counts for zero, one and two positives.",
  "The individual counts are 1, 12 and ~\\binom{12}{2}=66~.",
  "The sum is 79.");
ask("Calculate both tails","A two-sided median test gives ten positives in twelve trials. Find its exact p-value.",
  two,start(2,1),"79/2048","Use symmetry to count the reflected lower tail.",
  "One tail has 79 of the 4096 patterns. The upper and lower sets here do not overlap.",
  "The probability is ~2(79)/4096=79/2048~.");
ask("Handle the centre","The observed count is exactly six positives from twelve in a two-sided test. Find the p-value.",
  two,start(6,0),1,"Which possible counts are at least zero away from the centre?",
  "The observed distance from six is zero, so every count is at least as extreme.",
  "The probability is one. Count the central position only once.");
ask("Interpret two levels","A two-sided test for a changed median has p-value ~79/2048~. What follows at the 5% and 1% levels?",
  two,start(2,1),"Reject at 5% only","Locate the exact fraction between the two levels.",
  "The p-value is approximately 0.03857.",
  "It is at most 0.05 but exceeds 0.01. The result is significant only at the higher level.",
  ["Reject at both levels","Do not reject at either level","Reject at 5% only","Reject at 1% only"]);

section("Build an exact critical region",undefined,12,[21,22,24,26],
  "A critical region lists the counts for which the null hypothesis will be rejected. With a discrete distribution the actual rejection probability under the null may be below the requested level. For a lower test find the largest integer c with ~P(S\\le c)\\le\\alpha~. For a symmetric two-sided region allocate half the allowed probability to each tail.",
  ["Eight observations at 5%","For a lower alternative ~P(S\\le1)=9/256~ but ~P(S\\le2)=37/256~. The rejection region is ~S\\le1~. For a two-sided 5% test, each tail has allowance 0.025. Only ~S=0~ and ~S=8~ are then included. The attained size is ~2/256=1/128~."]);
ask("Choose the largest lower cut","For eight observations a lower-tail test at 5% has probabilities ~P(S\\le0)=1/256~, ~P(S\\le1)=9/256~ and ~P(S\\le2)=37/256~. Find the largest count in its rejection region.",
  size,start(2,0),1,"Find the largest cumulative probability no greater than 0.05.",
  "The cumulative probability through one is about 0.03516. Through two it is about 0.1445.",
  "One is the largest admissible lower cut.");
ask("Reflect an upper region","With eight observations a one-sided 5% lower rejection region is ~S\\le1~. Find the smallest count in the corresponding upper rejection region.",
  size,start(2,0),7,"Use the symmetry of the fair-sign law.",
  "The lower counts are 0 and 1.",
  "The upper counts are 8 and 7, so the smallest is 7.");
ask("Find the two-sided size","For eight observations a two-sided rejection region consists of zero or eight positives. Find its actual probability under the null.",
  size,start(2,1),"1/128","Each endpoint corresponds to one sign pattern.",
  "The two events are disjoint. Each has probability ~1/256~.",
  "The total is ~2/256=1/128~. The discrete test is conservative at 5%.");
ask("Check the next pair of bars","With eight observations, what is the null probability of the enlarged two-sided region ~S\\le1~ or ~S\\ge7~?",
  size,start(2,1),"9/128","Each tail contains two possible counts.",
  "The lower region contains nine patterns. The upper region contains nine more.",
  "The combined probability is ~18/256=9/128~, above 0.05. The enlarged region is too large.");
ask("Find the smallest sample that can reject","For a two-sided test rejecting only when all signs agree, find the smallest sample size n for which the null probability of rejection is at most 0.05.",
  size,start(0,1),6,"There are two all-alike sign patterns.",
  "Require ~2/2^n\\le0.05~, or ~2^n\\ge40~.",
  "Five observations give 32 patterns. Six give 64. The minimum is 6.");
ask("Choose a two-sided region for twelve","For twelve fair signs the cumulative probabilities at 2 and 3 are ~79/4096~ and ~299/4096~. Which symmetric 5% region uses the largest possible tails?",
  size,start(6,1),"S at most 2 or at least 10","Compare one tail with 0.025.",
  "The cumulative probability through 2 is about 0.01929. Through 3 it is about 0.073.",
  "Use the lower cutoff 2 and its reflection 10. This gives the largest symmetric region within the allowance.",
  ["S at most 3 or at least 9","S at most 2 or at least 10","S at most 1 or at least 11","Only S equal to 6"]);
ask("Interpret the attained size","A symmetric two-sided sign test has achieved rejection probability 0.03857 under its null, with a planned level of 5%. What does that mean?",
  size,start(6,1),"Under the null the procedure rejects in about 3.86% of repeated samples","The probability is calculated assuming the null.",
  "A test's actual size is its rejection probability when the null model holds.",
  "The available integer counts produce a size below 5%. It is not a probability that the null hypothesis is true.",
  ["There is a 3.86% chance that the null is true","Every sample rejects the claim","Under the null the procedure rejects in about 3.86% of repeated samples","Only 3.86% of individual readings are positive"]);

section("Exit check · make a decision about a median",undefined,7,[28,29,30],
  "State the hypotheses, count above the claim, give the binomial null law and calculate the appropriate inclusive probability. Compare with the planned level and describe the evidence in the original units and direction.",
  ["A short delivery sample","A courier asks whether the median exceeds 40 minutes. Of eight independent times, seven exceed 40. Under ~H_0:m=40~, the probability of at least seven positives is ~9/256~. This is below 0.05, so there is evidence that the median delivery time exceeds 40 minutes."]);
ask("Exit · count above the target","A second courier tests whether the population median exceeds 40 minutes. The times are 38, 41, 43, 46, 48, 52, 54 and 57. Find s, the number of positive signs.",
  tail,start(7,1),7,"Compare each time with 40.",
  "One time falls below 40 and no time equals 40.",
  "The other seven times give positive signs.");
ask("Exit · obtain the exact probability","For an increase in the median, seven of eight times exceed the claim. Find the exact one-sided p-value.",
  tail,start(7,1),"9/256","Use the upper tail including the observed count.",
  "There are eight patterns with seven positives and one with eight positives.",
  "The probability is ~9/2^8=9/256~.");
ask("Exit · report the result","An upper sign test for the median delivery time gives ~p=9/256~. The null value is 40 minutes and the planned level is 5%. What is the correct conclusion?",
  tail,start(7,1),"There is evidence that the median exceeds 40 minutes","Use the direction of the stated alternative.",
  "The p-value is approximately 0.03516, below 0.05.",
  "Reject the null hypothesis in favour of a higher median. The test has not established the population mean.",
  ["The mean must be 40 minutes","There is evidence that the median exceeds 40 minutes","The median is known exactly","Every future delivery will exceed 40 minutes"]);

export const fsNonparamSignDeck=assemble(advancedLessons.find(l=>l.id==="fsNonparamSign")!,groups,cards,{model:count,seed:start(0,0)},{
  hook:"Eight of ten observations exceed a target. The probability of exactly eight is below 5%. Why can a test for an increase still fail to reject?",
  objective:"Use the positive sign count to conduct exact one-sided and two-sided tests of a population median and determine attainable rejection regions.",
  success:"I can choose the tail from the question, include the observed count and distinguish a single bar from the complete p-value.",
  codes:"9231 Further Probability & Statistics · 4.4 Non-parametric tests · Single-sample sign tests",
  homework:"An independent sample of ten reaction times in milliseconds is 181, 184, 185, 189, 191, 193, 195, 196, 198, 207. Test whether the population median has fallen below 200. State the hypotheses and count positive signs. Find the exact p-value. Report the decision at 5% and explain whether it changes at 1%.",
  examples,notes:[
    ["Claim","Decide on a lower, upper or two-sided alternative before inspecting the result."],
    ["Count","S counts readings above the proposed population median."],
    ["Null law","Independent fair signs give a binomial count with probability one half."],
    ["Tail","Include the observed count and every more extreme count in the chosen direction."],
    ["Level","Reject for a p-value at most the stated level and describe the evidence in context."]
  ]
});
