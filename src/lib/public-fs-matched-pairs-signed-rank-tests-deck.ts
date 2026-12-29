import {advancedLessons} from "./public-advanced-lessons";
import type {FSNonparamMatchedModel} from "./public-fs-matched-pairs-signed-rank-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSNonparamMatchedModel>();
const jobs="fsSameJob",order="fsRestorePairs",saving="fsPairedSpeed",change="fsPairOffsets",risk="fsPairedRisk";
const start=(...v:number[])=>[...v,0];

section("Identify the unit and the paired change",undefined,10,[1,2,4],
  "Measure both methods on the same job. Write X for the old time, Y for the new time and ~D=Y-X~ for the change. A saving gives a negative D. Let ~m_D~ be the population median of the differences. The matched-pairs signed-rank test requires independent pairs with continuous symmetric differences. We use nonzero differences with distinct magnitudes.",
  ["A production trial","Seven independent jobs take 42, 31, 45, 29, 40, 36 and 55 seconds by X. Their corresponding Y times are 38, 33, 37, 28, 34, 31 and 51.5. Subtract within each row to obtain −4, 2, −8, −1, −6, −5 and −3.5 seconds. Six jobs are faster by Y."]);
ask("Count the independent comparisons","The same seven designs are each made by methods X and Y. The designs are independently sampled. The analyst has fourteen times. What sample size should the matched-pairs test use?",
  jobs,start(3,0),7,"Count one experimental unit for each pair of times.",
  "The two observations for each design are linked by that design.",
  "Seven independently sampled designs provide seven independent differences.");
ask("Keep the row intact","Job 2 takes 31 s under X and 33 s under Y. Job 3 takes 45 s under X and 37 s under Y. Calculate the two values of Y minus X in job order, in seconds.",
  jobs,start(3,0),[2,-8],"Do both subtractions within the original rows.",
  "For job 2, ~33-31=2~. For job 3, ~37-45=-8~.",
  "The ordered changes are 2 and −8 seconds. The second of these is a saving.","ordered");
ask("Choose the population variable","The study concerns a saving with the new method. For D = Y − X, which alternative should be specified before testing?",
  jobs,start(3,0),"The population median paired difference is negative","A shorter time under Y gives a negative difference.",
  "The null hypothesis is ~H_0:m_D=0~.",
  "The predicted saving gives ~H_1:m_D<0~ for the population of paired differences.",
  ["Every job will be faster","The population median paired difference is negative","The two sample medians are identical","The population median paired difference is positive"]);
ask("Audit the conditions","A set of jobs is sampled independently. Old times are skewed, as are new times. Which additional information supports a matched-pairs signed-rank test with distinct nonzero distances?",
  jobs,start(3,0),"The within-job differences have a continuous symmetric distribution","Identify which variable receives the ranks.",
  "The analysis uses one difference per independent pair.",
  "Symmetry and continuity are required for the differences. Each original time distribution may be skewed.",
  ["Both sets have the same sample size","All before readings are positive","The within-job differences have a continuous symmetric distribution","The two columns are sorted separately"]);
ask("Detect a recording change","The last job originally takes 55 s under X and 51.5 s under Y. A correction changes Y to 58.5 s. What is the revised value of D for that job in seconds?",
  jobs,start(3,1),"3.5","Hold the original X time fixed.",
  "Recalculate ~Y-X=58.5-55~.",
  "The revised difference is +3.5 seconds. The job now takes longer under Y.");

section("Rank the matched differences",undefined,10,[6,7,9,10],
  "Rank the magnitudes of D from smallest to largest. Put each rank back on the original job and restore its sign. P is the positive rank total and Q is the sum of the negative rank magnitudes. The two totals add to ~n(n+1)/2~.",
  ["Use the original seven jobs","The ordered distances 1, 2, 3.5, 4, 5, 6, 8 belong to jobs 4, 2, 7, 1, 6, 5, 3. The signed ranks in job order are −4, 2, −7, −1, −6, −5 and −3. The only adverse job has rank 2, so ~P=2~ and ~Q=28-2=26~."]);
ask("Put a rank back in its row","Seven changes in job order are −4, 2, −8, −1, −6, −5 and −3.5 seconds. Find the signed rank for the final job.",
  order,start(3,0),-3,"Find the position of 3.5 among the distances.",
  "Only distances 1 and 2 are smaller than 3.5, giving rank 3.",
  "The last change is negative, hence the signed rank is −3.");
ask("Sum the rank magnitudes","Seven jobs give signed ranks −4, 2, −7, −1, −6, −5 and −3. Enter P and Q in that order.",
  order,start(3,0),[2,26],"The negative column contributes positive magnitudes to Q.",
  "Only rank 2 is positive, giving ~P=2~.",
  "For the negative ranks, ~Q=4+7+1+6+5+3=26~. The total is 28.","ordered");
ask("Recompute after an edit","The paired changes are now −4, 2, −8, −1, −6, −5 and −6.5 seconds. What is the new signed rank of the last change?",
  order,start(6,0),-6,"Rank all seven distances again.",
  "The new absolute order is 1, 2, 4, 5, 6, 6.5, 8.",
  "The sixth position has a negative change, so its signed rank is −6.");
ask("Read a reversed difference column","Using new minus old, P = 2 and Q = 26 for seven matched jobs. An analyst recomputes every difference as old minus new. Find the new positive rank total.",
  order,start(3,1),26,"All seven distances stay fixed under a sign reversal.",
  "Every formerly negative change is now positive.",
  "The previous Q becomes the new P, which is 26.");
ask("Diagnose an invalid workflow","An analyst independently sorts the seven X times and the seven Y times, then subtracts the first from the first and so on. What is the main problem?",
  order,start(3,0),"The two times in a row may refer to different jobs","Recall the reason for matching before any ranking.",
  "A hard job may have a different position in the two sorted columns.",
  "Independent sorting can destroy the matches. Subtract the two times for each actual job first, then rank the absolute changes.",
  ["The two times in a row may refer to different jobs","Negative ranks cannot occur","The two methods must have identical times","The total rank becomes fourteen"]);

section("Test a proposed saving",undefined,11,[11,12,14,15],
  "Under ~H_0:m_D=0~, symmetry and independence give equal probability to all assignments of signs to the absolute ranks. For ~H_1:m_D<0~ small P supports a saving. Compare P with the one-tailed critical value using the number of pairs.",
  ["A borderline reduction","With seven pairs, the one-tailed 5% critical value is 3. Suppose the only longer time has rank 3. Then ~P=3~ and ~Q=25~. Positive subsets with sums at most 3 are the empty set, {1}, {2}, {3} and {1, 2}. Thus ~p=5/128~ and we reject the null in favour of a median reduction."]);
ask("Find the adverse sum","The paired changes Y minus X are −4, −2, −8, −1, −6, −5 and 3.5 seconds. The claim is a saving by Y. Calculate the rank sum in the rejection rule.",
  saving,start(3,0),3,"A longer time under Y counts against the prediction.",
  "Only 3.5 has a positive sign. Its distance follows 1 and 2.",
  "The adverse positive total is ~P=3~.");
ask("Enumerate a small lower tail","With seven pairs and an observed positive rank sum of 2, find the exact one-sided p-value for a reduction in Y minus X.",
  saving,start(2,0),"3/128","List positive subsets with sums at most two.",
  "The empty set, {1} and {2} are the three possibilities.",
  "The seven ranks have ~2^7=128~ equiprobable sign assignments under the null. Hence ~p=3/128~.");
ask("Check the critical column","For seven independent pairs, the 5% one-sided signed-rank critical value is 3 and the two-sided value is 2. The team specified a reduction in advance. Which critical value applies?",
  saving,start(3,0),3,"Use the direction in the original claim.",
  "A reduction is a directional alternative, so a single tail is used.",
  "The one-sided value for seven pairs is 3.");
ask("Reverse the claim consistently","A study uses old minus new time instead of new minus old. A saving was predicted. The reversed data give P = 25 and Q = 3. Which rule tests the original claim at 5% for seven pairs?",
  saving,start(3,1),"Reject for Q at most 3","An improvement is now a positive difference.",
  "The alternative becomes a positive median of old minus new.",
  "Small Q supports that alternative. The observed Q equals the cutoff, so the decision stays the same.",
  ["Reject for P at most 3","Reject for Q at most 3","Reject for Q at least 25","Reject for T at most 2"]);
ask("Compare adjacent outcomes","In a second study of seven pairs the result is P = 4. Five null patterns give P at most 3 and two more give P exactly 4. Find the one-sided p-value for a reduction.",
  saving,start(4,0),"7/128","Include the observed outcome.",
  "The tail contains ~5+2=7~ assignments out of 128.",
  "The probability is ~7/128~. It exceeds 0.05, so there is insufficient evidence of a reduction.");

section("Check for any change and explore shared delays",undefined,10,[16,17,19],
  "When either direction would matter, compare ~T=\\min(P,Q)~ with the two-tailed critical value. Adding the same delay to X and Y on a given job preserves its difference even if the delay varies between jobs.",
  ["A change to the timing system","Eight paired differences are 7, −3, 5, 9, 1, 4, 2 and 6 seconds. Only rank 3 is negative. Thus ~Q=3~, ~P=36-3=33~ and ~T=3~. The two-sided 5% cutoff is 3. Reject the zero median. The data suggest a change in the population median paired time difference."]);
ask("Use the smaller total","For eight jobs Y minus X gives 7, −3, 5, 9, 1, 4, 2 and 6 seconds. Calculate T for a two-sided matched-pairs test.",
  change,start(3,0),3,"Determine the rank of the only negative observation.",
  "The negative distance 3 has rank 3. The other ranks add to 33.",
  "The smaller total is ~T=\\min(3,33)=3~.");
ask("Reconstruct a delayed observation","For one job X is 31 s and Y is 28 s. Logging adds 4 s to both observations. Find Y minus X in seconds after this delay.",
  change,start(3,1),-3,"Include the logging delay in both terms.",
  "The recorded values become 35 s and 32 s.",
  "The new difference is ~32-35=-3~ seconds, unchanged.");
ask("Track a change of baseline","Each of eight jobs has a different delay added equally to both times for that job. The original rank sums were P = 33 and Q = 3. Find P after the delays.",
  change,start(3,1),33,"Express the two changed times using one delay per job.",
  "A common delay c cancels because ~(Y+c)-(X+c)=Y-X~.",
  "Every signed rank is preserved. Hence the positive total stays 33.");
ask("Compute both matched tails","The observed T is 3 for eight independent pairs. Five sign patterns have P at most 3 and five have Q at most 3. The tails are disjoint. What is the exact two-sided probability?",
  change,start(3,1),"5/128","Count the extreme assignments in either direction.",
  "The favourable assignments total ~5+5=10~.",
  "Out of 256 assignments the probability is ~10/256=5/128~.");
ask("Interpret a non-rejection","For eight pairs and a planned test of any change, T is 4 and the two-sided 5% cutoff is 3. What is the conclusion?",
  change,start(4,0),"There is insufficient evidence of a nonzero median paired change","Apply the rule for small T.",
  "Since 4 exceeds 3, the result is outside the rejection region.",
  "The sample does not establish a nonzero median change. Equality of the methods has not been proved.",
  ["The two times agree on every job","The new method is certainly slower","There is insufficient evidence of a nonzero median paired change","The new method is certainly faster"]);

section("Separate the evidence from the chosen level",undefined,12,[21,22,24,26],
  "For ten pairs the one-tailed critical values are 10 at 5% and 5 at 1%. Specify the level in advance. The same signed differences give the same exact probability under either rule, even when the two rules give different decisions.",
  ["An engineering threshold","Ten paired changes have positive ranks 1 and 7 only. Then ~P=8~ and ~Q=55-8=47~. For a reduction, 25 of 1024 equally likely null patterns have positive total at most 8. So ~p=25/1024~. This would be significant at 5% but not at 1%."]);
ask("Combine two adverse jobs","The ten changes Y minus X are −5, −10, −9, 1, −3, −6, −4, −2, −8 and 7 seconds. Calculate P for the proposed reduction.",
  risk,start(5,0),8,"Here the distances are the integers 1 to 10 in a mixed order.",
  "The two positive changes have distances 1 and 7, with corresponding ranks 1 and 7.",
  "Their sum is ~P=1+7=8~.");
ask("Complete the ten-pair calculation","Two slower jobs have positive ranks 1 and 7 among ten pairs. Find the negative rank magnitude total Q.",
  risk,start(5,0),47,"Check the complete rank sum for ten pairs.",
  "The total is ~10(11)/2=55~ and P is 8.",
  "The remaining ranks contribute ~Q=55-8=47~.");
ask("Quantify the observed evidence","For ten matched pairs 25 assignments have positive rank sum at most the observed value. Give the exact p-value for a lower median change.",
  risk,start(5,0),"25/1024","Find the number of possible sign assignments.",
  "The ten independent symmetric differences have ~2^{10}=1024~ equally likely sign patterns under the null.",
  "The relevant lower tail has probability ~25/1024~.");
ask("Choose a stricter threshold","A supervisor requires a one-tailed test at 1% before claiming a saving. P is 8 and the 1% critical value is 5. What should be reported?",
  risk,start(5,1),"Insufficient evidence of a median saving at 1%","Use the planned level even if another rule would reject.",
  "The observed adverse rank total 8 exceeds the cutoff 5.",
  "There is insufficient evidence at 1% for a negative population median difference.",
  ["The method has no effect","Insufficient evidence of a median saving at 1%","A saving is established at 1%","Exactly 1% of jobs will be slower"]);
ask("Work at the 5% boundary","The only positive ranks are 1 and 9 for ten pairs. Calculate the adverse rank sum and compare it with the one-tailed 5% cutoff of 10. Enter the sum.",
  risk,start(7,0),10,"The rejection rule includes equality.",
  "Add the positive ranks to obtain ~1+9=10~.",
  "This equals the cutoff, giving evidence of a saving at the planned 5% level.");
ask("Compare the sign and signed-rank conclusions","Eight of ten jobs are faster. The two slower jobs have ranks 1 and 7. For a reduction, the sign test probability is 56/1024 and the signed-rank probability is 25/1024. Assuming symmetry, which test rejects at 5%?",
  risk,start(5,0),"Only the signed-rank test","Compare both probabilities with 0.05.",
  "The sign test gives ~56/1024>0.05~. It uses only the count of slower jobs.",
  "The signed-rank test also uses their ranks, giving ~25/1024<0.05~. Only that test rejects.",
  ["Both tests","Only the sign test","Neither test","Only the signed-rank test"]);
ask("Choose a robust paired alternative","For a new group of independent pairs, the continuous population of differences is strongly asymmetric. Which procedure is appropriate for a small-sample test of the median difference?",
  risk,start(8,1),"Paired sign test","Match the assumption to the distribution of the differences.",
  "The signed-rank argument depends on symmetry of the paired changes.",
  "A paired sign test can target the median using the directions alone without symmetry.",
  ["Paired sign test","Matched-pairs signed-rank test","Independent rank-sum test","Unpaired t-test"]);

section("Check a matched trial from start to finish",undefined,7,[28,29,30],
  "Write the subtraction, the hypotheses about the population median change, and the conditions. Record the signed ranks and both sums. Compare the adverse sum with the correct one-tailed boundary and state what the evidence means for the process.",
  ["Packing time","Seven independently sampled orders have new minus old packing times of −4, −2, −8, −1, −6, −5 and 3.5 seconds. Assume continuous symmetric differences. Test ~H_0:m_D=0~ against ~H_1:m_D<0~. The only positive rank is 3. Hence ~P=3,Q=25~. The one-tailed 5% cutoff is 3. There is evidence of a negative population median change in packing time."]);
ask("Exit · use the matched reading","One of seven repairs takes 42 s using the original guide and 38 s using the revised guide. Calculate revised minus original in seconds.",
  saving,start(6,0),-4,"The revised guide defines the first term.",
  "Use the two times belonging to the same repair.",
  "The observed difference is ~38-42=-4~ seconds.");
ask("Exit · identify the opposing rank","Across seven independent repairs the revised minus original times are −4, −2, −8, −1, 6, −5 and −3.5 seconds. Find the positive rank total.",
  saving,start(6,0),6,"Locate distance 6 among the ordered magnitudes.",
  "The distances are 1, 2, 3.5, 4, 5, 6 and 8 in increasing order.",
  "The only positive change has rank 6, so P equals 6.");
ask("Exit · report the result for repairs","In a trial of seven independent repairs the continuous symmetric differences are revised minus original time. A saving was predicted. P = 6, Q = 22 and the one-tailed 5% cutoff is 3. Which conclusion follows?",
  saving,start(6,0),"Insufficient evidence of a reduction in median paired time at 5%","Select the sum opposing the predicted saving.",
  "The reduction alternative requires small P. Here ~6>3~, so the result is outside the critical region.",
  "There is insufficient evidence of a negative population median difference. Six faster repairs alone do not settle the test.",
  ["A saving is established because Q exceeds 3","There is no difference on any repair","Insufficient evidence of a reduction in median paired time at 5%","The median time has significantly increased"]);

export const fsNonparamMatchedDeck=assemble(advancedLessons.find(l=>l.id==="fsNonparamMatched")!,groups,cards,{model:jobs,seed:start(3,0)},{
  hook:"Two methods handle the same jobs. If six out of seven finish faster with the new method, can the size of the one delay change a test decision?",
  objective:"Build signed ranks from matched observations, choose the correct exact test and interpret the evidence for a change in the median paired difference.",
  success:"I can preserve each pair, reverse the sign convention without changing the claim and explain why the planned significance level matters.",
  codes:"9231 Further Probability & Statistics · 4.4 Non-parametric tests · Wilcoxon matched pairs",
  homework:"Seven independent routes take 23, 31, 22, 36, 29, 25 and 41 minutes before a change and 20, 32, 18, 34, 23, 20 and 34 minutes afterwards. Assume continuous symmetric differences. Construct the signed ranks for after minus before. Find the exact probability for a fall in median paired time and report the 5% decision.",
  examples,notes:[
    ["Pairing","Each original row contributes one change to the analysis."],
    ["Conditions","Check independence across pairs and symmetry of the differences."],
    ["Rank","Sort the distances from zero and restore signs in pair order."],
    ["Alternative","A reduction in new minus old favours small P."],
    ["Conclusion","State the planned level and describe evidence about the population median change."]
  ]
});
