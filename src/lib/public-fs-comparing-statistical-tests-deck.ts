import {advancedLessons} from "./public-advanced-lessons";
import type {FSNonparamCompareModel} from "./public-fs-comparing-statistical-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSNonparamCompareModel>();
const shape="fsTailReading",compare="fsTwoProcedures",match="fsPairPrecision",order="fsOrderConfound",mix="fsSiteMix";
const start=(...v:number[])=>[...v,0];

section("Start with the quantity in the claim",undefined,10,[1,2,4],
  "Identify the population and whether the claim concerns a mean, a median or a comparison of distributions. Inspect the design and the assumptions before choosing the test. A sign test uses independent continuous observations and does not require symmetry. A signed-rank test also needs symmetry.",
  ["A delayed appointment","Nine ordered waiting times are 10, 11, 14, 16, 17, 20, 22, 25 and 83 minutes. The median is 17 and six times exceed 15.5. Replacing 83 by 29 leaves both facts unchanged. The mean falls from ~218/9~ to ~164/9~. A single long wait can affect the summaries very differently."]);
ask("Locate the middle patient","Nine independent patients wait 10, 11, 14, 16, 17, 20, 22, 25 and 83 minutes. Find the sample median in minutes.",
  shape,start(6,0),17,"Find the central position of the ordered times.",
  "With nine observations the middle position is ~(9+1)/2=5~.",
  "Four values fall on either side of 17, so the median is 17 minutes.");
ask("Measure the sensitivity of the mean","One recorded wait is corrected from 83 to 29 minutes. All eight other waits are unchanged. By how many minutes does the sample mean decrease?",
  shape,start(0,0),6,"Distribute the change in total across nine observations.",
  "The total falls by ~83-29=54~ minutes.",
  "Dividing by 9 gives a decrease of 6 minutes.");
ask("Use a different claim","The proposed median wait is 18.5 minutes. Recorded waits are 10, 11, 14, 16, 17, 20, 22, 25 and 83 minutes. Find the positive sign count for a test of that median.",
  shape,start(6,1),4,"Compare each reading with the proposed value.",
  "The waits above 18.5 are 20, 22, 25 and 83.",
  "This gives four positive signs. The size of the last excess is irrelevant to the count.");
ask("Select a small-sample procedure","Independent continuous waiting times come from a population with a known long right tail. The clinic asks whether the median exceeds 15.5 minutes. Which method is suitable for nine observations?",
  shape,start(6,0),"One-sample sign test","Check the target and the population shape.",
  "This is one sample and a claim about a median. Asymmetry makes a signed-rank model unsuitable.",
  "The sign test uses the fair-sign property under the proposed median without assuming symmetry.",
  ["Paired t-test","One-sample sign test","Independent rank-sum test","One-sample signed-rank test"]);
ask("Protect a claim about the mean","A contract specifies the population mean waiting time. A manager proposes using a sign test because the waits are skewed. What is the main objection?",
  shape,start(6,0),"The sign test targets a median","A valid method must address the quantity in the contract.",
  "The sign count uses the proportion above a proposed centre.",
  "With skewness the mean and median can differ. A sign test of the median does not establish compliance with a mean requirement.",
  ["The sample size must be even","All observations must be paired","The sign test targets a median","The sign test assumes a normal population"]);

section("Compare two valid analyses of one sample",undefined,10,[6,7,9,10],
  "Let ~m_D~ denote the population median change. For independent continuous changes symmetric about zero under the null, both procedures can test ~H_0:m_D=0~. The sign test counts positive changes S. The signed-rank test also uses the ranks of the absolute changes. For an increase use large S or a small negative rank total Q.",
  ["Seven positive changes","Eight changes are 2, 4, 6, 8, 10, −12, 14 and 16. The sign count is 7. Its upper probability is ~9/256~. The only negative magnitude has rank 6. Fourteen sign assignments give ~Q\\le6~, so the signed-rank probability is ~14/256~. At 5% only the sign test rejects."]);
ask("Find the pieces of evidence","For changes 2, 4, 6, 8, 10, −12, 14 and 16, enter the number of positive signs and the negative rank magnitude total, in that order.",
  compare,start(6,0),[7,6],"Count the positive entries, then locate 12 among the distances.",
  "Only one of the eight changes is negative, giving seven positive changes.",
  "Distance 12 occupies rank 6. Thus ~S=7~ and ~Q=6~.","ordered");
ask("Find the upper sign probability","For eight independent continuous changes with null median zero, seven are positive. Calculate the exact sign-test probability for a predicted increase.",
  compare,start(6,0),"9/256","Include the case of all eight positive.",
  "There are eight ways to have exactly seven positives and one way to have all eight.",
  "The upper probability is ~(8+1)/2^8=9/256~.");
ask("Reconstruct the other tail","For eight fair signs assigned to ranks 1 to 8, the counts for Q equal to 0 through 6 are 1, 1, 1, 2, 2, 3 and 4. Find the exact lower probability through 6.",
  compare,start(6,0),"7/128","Sum the assignments before converting to a probability.",
  "The seven counts add to 14.",
  "There are 256 assignments. Hence ~14/256=7/128~.");
ask("Explain the apparent disagreement","The one-sided sign and signed-rank probabilities for the same sample are 9/256 and 14/256 respectively. Both procedures meet their assumptions. What explains the different decisions at 5%?",
  compare,start(6,0),"The signed-rank test also uses ordered magnitudes","Compare the information kept by the tests.",
  "The first probability is below 0.05 and the second is above. A large negative change counts as one sign but can carry a large rank.",
  "The procedures weight the evidence differently. The disagreement alone does not invalidate either model.",
  ["A valid test must always reject","Both methods test a known population variance","Only the sign test uses absolute ranks","The signed-rank test also uses ordered magnitudes"]);
ask("Move the negative change to rank two","A second symmetric sample of eight has seven positive signs and one negative at rank 2. The planned alternative is a nonzero median change in either direction. Three assignments have Q at most 2. Which method rejects at 5%?",
  compare,start(2,1),"Only the signed-rank test","Double the corresponding one-sided probabilities.",
  "The sign probability is ~18/256>0.05~. The signed-rank probability is ~6/256<0.05~.",
  "Only the signed-rank procedure rejects. The lone negative now carries very little rank weight.",
  ["Both procedures","Only the signed-rank test","Only the sign test","Neither procedure"]);

section("Use the actual pairing",undefined,11,[11,12,14,15],
  "When each learner completes two assessments, subtract within learner. A paired t-test targets the population mean change and gives an exact small-sample test under independent normal differences. Signed ranks target a centre under symmetry. For a median with doubtful symmetry consider paired signs.",
  ["Six linked scores","Starting scores are 20, 24, 28, 32, 36 and 40. The corresponding follow-up scores are 22, 21, 33, 31, 40 and 46. The changes are 2, −3, 5, −1, 4 and 6. Their mean is ~13/6~. The sample variance is ~[91-13^2/6]/5=377/30~."]);
ask("Identify the population for a t-test","Six independently sampled learners take two assessments each. A small-sample paired t-test is proposed for mean improvement. Which observations must have a normal population model for the exact test?",
  match,start(0,0),"The within-learner differences","Write the variable used in the paired test statistic.",
  "Each learner supplies one change from the first score to the second.",
  "The normal model concerns these independent changes. Separate checks on the two score columns cannot replace it.",
  ["The within-learner differences","The learner identity numbers","The pooled ranks","The absolute values of the two scores"]);
ask("Find the mean paired gain","Follow-up minus starting scores for six learners are 2, −3, 5, −1, 4 and 6. Find the exact mean gain.",
  match,start(0,0),"13/6","Keep both negative changes.",
  "Adding the six differences gives 13.",
  "The mean change is ~13/6~ score units.");
ask("Evaluate the spread of the gains","Six paired differences have sum 13 and sum of squares 91. Calculate the unbiased sample variance of the differences as a fraction.",
  match,start(0,0),"377/30","Subtract the correction for the estimated mean.",
  "The centred sum of squares is ~91-169/6=377/6~.",
  "There are five degrees of freedom, so the variance is ~377/30~.");
ask("Diagnose a spreadsheet error","A teacher rotates the follow-up column by one row but leaves the starting scores fixed. The original mean gain was 13/6. What mean will the new differences have if no value is lost?",
  match,start(0,1),"13/6","Compare the totals before and after the error.",
  "Rotating the values preserves both column sums. Their difference remains 13.",
  "The new differences still average ~13/6~. Their individual values and spread can be badly distorted.");
ask("Select a method for two different cohorts","A second study compares unrelated learners in two schools. Scores are independent and continuous, with symmetric distributions of comparable shape and spread. Which rank procedure tests for a location shift?",
  match,start(0,0),"Wilcoxon rank-sum test","Check whether an actual learner links the two samples.",
  "Different learners contribute to the two cohorts. Equal sample sizes would not create matches.",
  "Pool the observations with group labels and use the rank-sum test.",
  ["Paired sign test","Wilcoxon matched-pairs signed-rank test","Wilcoxon rank-sum test","One-sample sign test"]);

section("Separate practice from the treatment effect",undefined,10,[16,17,19],
  "If everyone uses A first, experience may make B appear better. Randomise the assignment of order and balance the sequences. Consider fatigue and carry-over. A statistical test of the observed changes alone cannot isolate the cause.",
  ["A timed assembly task","Let ~D=t_A-t_B~. In a model B saves three seconds before any practice effect. The second attempt saves two further seconds. A then B gives an expected saving of 5 seconds. B then A gives 1 second. With equal numbers in each order, the expected average is 3 seconds."]);
ask("Calculate an apparent benefit","Method B has a three-second advantage. The second attempt is two seconds faster through practice. Everyone tries A then B. Find the expected saving in seconds using A time minus B time.",
  order,start(8,0),5,"Which method also receives the practice benefit?",
  "B is always second, so the practice saving acts in the same direction as its method advantage.",
  "The expected apparent saving is ~3+2=5~ seconds.");
ask("Swap the sequence","Method B saves three seconds. Being second saves two seconds, and all participants try B first. Find the expected difference A time minus B time.",
  order,start(0,0),1,"This time A receives the practice benefit.",
  "A's time is reduced by two seconds.",
  "The expected difference falls from three to ~3-2=1~ second.");
ask("Quantify an imbalance","Six participants try A then B and two try B then A. Their expected differences A minus B are 5 and 1 seconds respectively. Find the expected mean difference across all eight.",
  order,start(6,0),4,"Weight the order means by their frequencies.",
  "The expected sum is ~6(5)+2(1)=32~.",
  "Divide by eight to get 4 seconds, one second above the method effect.");
ask("Allocate the two sequences","Eight participants compare two methods. The practice effect adds the same amount to one order's expected saving as it subtracts from the other. How many should use A first for the average order contribution to be zero?",
  order,start(4,0),4,"Each positive contribution needs an opposite contribution.",
  "For k participants taking A first, the other order has ~8-k~.",
  "Set ~k=8-k~ to obtain 4. Randomly assign individuals to the two balanced groups.");
ask("Plan for carry-over","In a paired study an active treatment may still affect the second measurement several days later. Which design change addresses this most directly?",
  order,start(4,1),"Allow a suitable recovery interval between treatments","Order balance alone may leave a treatment effect in the second period.",
  "A residual treatment effect can contaminate the next observation.",
  "Allow enough time for that effect to dissipate where feasible and assign the two orders fairly.",
  ["Always use the active treatment first","Round each observation to fewer places","Allow a suitable recovery interval between treatments","Ignore the second observation in every pair"]);

section("Evaluate sampling and interpretation",undefined,12,[21,22,24,26],
  "A representative sampling frame matters before any calculation. Larger samples can reduce random error while leaving selection bias intact. State which population the data can describe, and separate an association from a causal conclusion.",
  ["Two equally large districts","East and West have mean journey times of 60 and 40 minutes. The city mean is 50. A sample with six equal blocks from East and two from West has expected mean ~[6(60)+2(40)]/8=55~ minutes. Increasing every block from 5 to 50 travellers leaves the expected bias at +5 minutes."]);
ask("Identify the target mean","East and West contain equal numbers of travellers. Their population mean journey times are 60 and 40 minutes. Find the city mean in minutes.",
  mix,start(6,0),50,"Use population proportions.",
  "Each district has weight one half.",
  "The overall mean is ~(60+40)/2=50~ minutes.");
ask("Find the expected sample mean","Six equal blocks are recruited from East with mean 60 minutes and two from West with mean 40 minutes. Find the expected unweighted sample mean in minutes.",
  mix,start(6,0),55,"Weight by the recruitment proportions.",
  "The total of the eight expected block means is ~6(60)+2(40)=440~.",
  "Each block contains the same number of people, so the expected sample mean is ~440/8=55~.");
ask("Evaluate a bigger survey","With 40 respondents the expected sample mean is 55 minutes and the target mean is 50. The team recruits ten times as many people using exactly the same district proportions. Find the new expected bias in minutes.",
  mix,start(6,1),5,"Bias equals expected estimate minus target.",
  "The expected sample mean remains 55 because the proportions stay the same.",
  "The expected bias remains ~55-50=5~ minutes.");
ask("Repair the recruitment plan","East and West are equally populous. Which design best addresses the district imbalance while keeping eight equally sized recruitment blocks?",
  mix,start(4,0),"Four randomly sampled blocks from each district","Match the population proportions and sample fairly within each district.",
  "A representative allocation gives each district half the total sample.",
  "Use four blocks per district with random recruitment. This removes the district-mix bias in the model.",
  ["Only recruit volunteers from East","Four randomly sampled blocks from each district","Repeat the original 6 to 2 mix ten times","Choose only the shortest journeys"]);
ask("Choose a test for a fixed mean","A random sample of eight independent observations comes from a normal population with unknown variance. The question concerns the population mean against a fixed target. Which procedure directly uses the normal assumption and estimates the standard error?",
  mix,start(4,0),"One-sample t-test","Use the sample standard deviation to assess a mean.",
  "For a normal population the standardised mean using the sample standard deviation has a t distribution under the null.",
  "A one-sample t-test with seven degrees of freedom directly tests the mean.",
  ["Independent rank-sum test","Paired sign test","One-sample t-test","Matched-pairs signed-rank test"]);
ask("Limit a causal claim","Commuters choose their own travel method. A representative survey shows a significant difference in journey times. What can the study establish without further assumptions?",
  mix,start(4,1),"An association between travel method and journey time","Distinguish random sampling from random assignment.",
  "People choosing a method may also differ in distance travelled and other relevant features.",
  "The comparison supports an association. Those differences prevent a direct claim that changing method caused the time difference.",
  ["The method caused the entire difference","An association between travel method and journey time","Every commuter would save time by switching","The test excludes all confounding"]);
ask("Avoid selecting a result after the event","A researcher tries a sign test and a signed-rank test, then reports only the smaller probability as though that procedure had been specified in advance. What is the problem?",
  compare,start(6,0),"Selective reporting can increase the false-positive risk","Consider the number of chances to obtain a small probability.",
  "Choosing a procedure after seeing both results changes the decision rule.",
  "The nominal level for one preselected test need not apply to this selection rule. Justify the method beforehand and report sensitivity analyses transparently.",
  ["The sample size automatically doubles","Both methods always give the same result","The data become independent","Selective reporting can increase the false-positive risk"]);

section("Defend one complete recommendation",undefined,7,[28,29,30],
  "A good recommendation links the design, the target and a defensible assumption. State what the data can answer and what change would improve the next study. A non-rejection does not establish equality.",
  ["Independent changes with uncertain symmetry","Eight independently selected drivers use both routes. Let D be the old time minus the new time. The continuous differences may be skewed. Test a zero median against a positive median with a paired sign test. Seven positives give ~p=9/256<0.05~. The sample supports a median saving. A fixed route order would still leave a possible practice effect."]);
ask("Exit · select a paired method","Eight independent drivers try two routes. The population of time differences is continuous and distinctly skewed. The target is the median difference. Which procedure respects both design and shape?",
  compare,start(6,0),"Paired sign test","Use one direction per matched driver.",
  "The repeated drivers create genuine pairs. The skewness undermines a signed-rank assumption.",
  "A paired sign test can address the median change under these conditions.",
  ["Independent rank-sum test","Paired sign test","One-sample test of the original times","Paired t-test for a median"]);
ask("Exit · quantify a reversal","Every driver uses route B second. Practice saves six seconds on the second trip. B's underlying advantage is three seconds. What is the expected apparent saving in seconds?",
  order,start(8,1),9,"Both effects favour route B.",
  "The fixed sequence gives B the full practice advantage.",
  "The observed saving is expected to be ~3+6=9~ seconds.");
ask("Exit · improve the design","Repeated trips may improve route knowledge. Which plan helps separate the route effect from a common practice effect for eight independent drivers?",
  order,start(4,1),"Randomly assign four drivers to each order","Both orders need to appear fairly.",
  "Comparing within driver preserves the match. Using each route second equally often balances a common practice benefit.",
  "Randomly assign four drivers per sequence and keep other conditions comparable.",
  ["Give everyone route A first","Keep only the four fastest drivers","Randomly assign four drivers to each order","Use two separate sorted lists"]);

export const fsNonparamCompareDeck=assemble(advancedLessons.find(l=>l.id==="fsNonparamCompare")!,groups,cards,{model:shape,seed:start(6,0)},{
  hook:"Can a test give a small probability even when the experiment cannot tell whether the treatment caused the change?",
  objective:"Choose tests by population target, design and assumptions. Evaluate apparently different results and diagnose threats to a valid conclusion.",
  success:"I can defend a test choice, compare the evidence retained by two methods and suggest a specific improvement to a study.",
  codes:"9231 Further Probability & Statistics · 4.4 Non-parametric tests · Choosing and evaluating tests",
  homework:"Eight independent users each try an old and a new interface. Old minus new time changes in seconds are 2, 4, −6, 8, 10, 12, 14 and 16. Assume continuous symmetric differences. For a predicted saving compare the exact sign and signed-rank probabilities at 5%. Explain why they differ. Propose a fair allocation of the two interface orders.",
  examples,notes:[
    ["Target","Decide whether the question concerns a mean, a median or identity of distributions."],
    ["Design","Check whether there is a real link between observations."],
    ["Conditions","For paired procedures examine the population of changes."],
    ["Evidence","State the chosen test before inspecting which probability is lowest."],
    ["Validity","Check order effects, sampling bias and the scope of the conclusion."]
  ]
});
