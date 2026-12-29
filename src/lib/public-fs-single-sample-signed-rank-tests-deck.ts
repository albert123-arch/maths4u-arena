import {advancedLessons} from "./public-advanced-lessons";
import type {FSNonparamSignedModel} from "./public-fs-single-sample-signed-rank-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSNonparamSignedModel>();
const order="fsAbsoluteOrder",ledger="fsRankLedger",weight="fsRankWeight",tail="fsRankDirection",both="fsRankSides";
const start=(...v:number[])=>[...v,0];

section("Measure distance from the proposed centre",undefined,10,[1,2,4],
  "Let m be the population median. Use the single-sample Wilcoxon signed-rank test for an independent random sample from a continuous symmetric distribution. Under ~H_0:m=m_0~ form ~D=X-m_0~. Rank the absolute deviations from 1 upwards. Restore the original signs. Here there are no zero differences or tied distances.",
  ["A sensor calibrated to 40","Six readings 44, 33, 42, 49, 39 and 45.5 give deviations 4, −7, 2, 9, −1 and 5.5. The sorted distances are 1, 2, 4, 5.5, 7, 9. Returning to the original order gives signed ranks 3, −5, 2, 6, −1 and 4."]);
ask("Locate the null centre","A factory asks whether the median strength of independent strips from a continuous symmetric population differs from 40 N. Which null hypothesis is appropriate?",
  order,start(4,0),"The population median is 40 N","Specify the population feature under test.",
  "The reference strength is 40 N. A difference in either direction is of interest.",
  "Test ~H_0:m=40~ against ~H_1:m\\ne40~ with strength in newtons.",
  ["The sample median must be 40 N","Every strip is stronger than 40 N","The population median is 40 N","The population median exceeds 40 N"]);
ask("Find a signed deviation","The proposed strength is 40 N. A strip breaks at 33 N. Find D in newtons using reading minus reference.",
  order,start(4,0),-7,"Use the same subtraction for every strip.",
  "Compute ~33-40~ before taking any absolute value.",
  "The distance is 7 N below the reference, so ~D=-7~ N.");
ask("Identify the rank-one strip","The strengths are 44, 33, 42, 49, 39 and 45.5 N. Which reading in newtons has absolute rank one about 40 N?",
  order,start(4,0),39,"Look for the closest value on either side.",
  "The distances from 40 are 4, 7, 2, 9, 1 and 5.5.",
  "The minimum is 1, belonging to 39 N.");
ask("Return the sign after ranking","Deviations from the proposed median are 4, −7, 2, 9, −1 and 5.5. Give the signed rank of the second deviation.",
  order,start(4,0),-5,"Count how many distances are below 7.",
  "Four distances are smaller, namely 1, 2, 4 and 5.5.",
  "Distance 7 has rank 5. The observed deviation is negative, giving −5.");
ask("Move the sixth observation","The first five deviations stay at 4, −7, 2, 9 and −1. The last one changes to −7.5. What is its new signed rank?",
  order,start(6,1),-5,"Order by magnitude again after the move.",
  "The distances in ascending order are 1, 2, 4, 7, 7.5, 9.",
  "The fifth distance belongs to a negative deviation, giving −5.");

section("Account for every rank once",undefined,10,[6,7,9,10],
  "Write P for the sum of positive ranks and Q for the sum of the magnitudes of negative ranks. Both sums are non-negative. Check ~P+Q=n(n+1)/2~ and define ~T=\\min(P,Q)~. The sign count alone cannot reconstruct the two rank sums.",
  ["Check a batch of eight","Suppose the signed ranks in collection order are 3, −7, 5, 1, 6, −2, 4, 8. The positive column gives 27. The negative column contributes ~7+2=9~. Their sum is ~8(9)/2=36~, leaving ~T=9~."]);
ask("Add the positive column","The signed ranks of eight deviations are 3, −7, 5, 1, 6, −2, 4 and 8. Calculate P.",
  ledger,start(0,0),27,"Keep ranks greater than zero.",
  "The six positive entries are 3, 5, 1, 6, 4 and 8.",
  "Their sum is ~3+5+1+6+4+8=27~.");
ask("Complete a missing column","There are eight deviations with distinct nonzero magnitudes. P is 27. Use the rank total to find Q.",
  ledger,start(0,0),9,"Calculate the sum of the integers from 1 to 8.",
  "The total is ~8(8+1)/2=36~.",
  "Hence ~Q=36-27=9~. Record the magnitude of the negative contribution.");
ask("Correct a misplaced sign","A sample gives P = 27 and Q = 9. The entry recorded as −7 should have been +7. The other ranks stay fixed. Find the corrected P.",
  ledger,start(7,0),34,"Transfer rank seven from the negative column.",
  "The corrected column includes all the previous positive ranks.",
  "Add seven to get ~27+7=34~. The negative column falls to 2.");
ask("Track a reversal","Eight signed ranks give P = 34 and Q = 2. All differences are negated. Find the new P and Q in that order.",
  ledger,start(7,1),[2,34],"Each magnitude stays at the same rank.",
  "Every positive rank becomes negative and every negative rank becomes positive.",
  "Exchange the two sums to obtain ~P=2, Q=34~.","ordered");
ask("Audit a two-sided statistic","A record for eight observations gives P = 21 and Q = 15. Calculate T and check the rank total.",
  ledger,start(6,0),15,"Use the smaller sum after checking the total.",
  "The total is ~21+15=36~, which agrees with ~8(9)/2~.",
  "The smaller rank sum is ~T=15~.");

section("Build the exact distribution from signs",undefined,11,[11,12,14,15],
  "Under the null, symmetry makes either sign equally likely at each distance. Independence gives ~2^n~ equally likely sign patterns conditional on the absolute ranks. Each subset of ranks can be the negative set. Count subsets with total at most the observed Q for an increase.",
  ["Why a negative rank of three matters","For nine readings and a single negative at rank 3, the negative subsets with total at most 3 are the empty set, {1}, {2}, {3} and {1, 2}. Five patterns out of 512 give a one-sided probability of ~5/512~."]);
ask("Count possible sign patterns","Nine independent readings have distinct distances from the null median of a continuous symmetric population. Given the distances, how many sign patterns are possible under the null?",
  weight,start(2,0),512,"There are two independent choices per rank.",
  "Choose above or below the median for each of the nine ranks.",
  "This gives ~2^9=512~ equally likely patterns.");
ask("Find the probability of no negative signs","Under the signed-rank null model for nine observations, what is the exact probability that Q equals zero?",
  weight,start(0,0),"1/512","Determine the only subset that sums to zero.",
  "All ranks are strictly positive, so the negative subset must be empty.",
  "Only one of the 512 patterns qualifies. Its probability is ~1/512~.");
ask("Separate mass from tail","With nine ranks, how many negative subsets give Q exactly 3?",
  weight,start(2,0),2,"Only distinct ranks can enter a subset.",
  "One possibility uses rank 3 alone. The other uses 1 and 2.",
  "No other distinct positive ranks sum to 3, so the count is 2.");
ask("Include more extreme evidence","Test for a higher median with nine observations. The observed negative ranks sum to 4. Calculate the exact one-sided probability.",
  weight,start(3,0),"7/512","Count all negative subsets with totals from zero to four.",
  "The numbers of subsets for totals 0, 1, 2, 3 and 4 are 1, 1, 1, 2 and 2. For 4 use {4} or {1, 3}.",
  "There are seven favourable patterns. Divide by 512 to get ~7/512~.");
ask("Hold the sign count fixed","In two samples of size nine the sole negative rank is 1 in A and 9 in B. Both test for a higher median about the same fixed target. Which gives the smaller one-sided signed-rank probability?",
  weight,start(8,0),"Sample A","Compare the totals of the negative subsets.",
  "A gives ~Q=1~ and B gives ~Q=9~. The lower tail for 9 includes every pattern counted for 1 and more.",
  "A gives stronger evidence of an increase. A sign test would see eight positives in either case.",
  ["They have the same probability","Sample B","The direction cannot be determined","Sample A"]);

section("Select a directional critical region",undefined,10,[16,17,19],
  "For ~D=X-m_0~ a higher median favours small Q. A lower median favours small P. Decide the alternative before sampling. The one-tailed 5% critical value for eight observations is 5. Reject when the appropriate sum is at most 5.",
  ["Set the largest safe boundary","For eight ranks there are 256 patterns. Counts for negative totals 0 through 6 are 1, 1, 1, 2, 2, 3, 4. Up to 5 there are 10 patterns, giving ~10/256<0.05~. Including 6 gives ~14/256>0.05~. The boundary is 5."]);
ask("Choose the sum for a gain","Light output is measured relative to a target of 40 units using D = output − 40. A gain was predicted. Which event supports that alternative?",
  tail,start(5,0),"A small Q","Think about the signs of large deviations in the predicted direction.",
  "A gain puts the larger ranks mostly on the positive side.",
  "P tends to be large, leaving a small Q as the rejection statistic.",
  ["A small P","Equal P and Q","A small Q","A small total P + Q"]);
ask("Decide on the boundary","A one-tailed 5% test for higher light output has n = 8, P = 31 and Q = 5. The critical value is 5. Choose the conclusion.",
  tail,start(5,0),"There is evidence of higher median output","Equality belongs to the rejection region.",
  "The relevant sum Q is 5, equal to the cutoff.",
  "Reject the null median at the 5% level in favour of higher median output.",
  ["There is evidence of higher median output","There is evidence of lower median output","There is insufficient evidence because the statistic must be below 5","Every lamp is brighter"]);
ask("Calculate the attained size","The rejection region for a higher median contains ten of the 256 equally likely null patterns. Give the actual significance level as a probability.",
  tail,start(5,0),"5/128","Use the probability of the entire rejection region under the null.",
  "The region includes ten sign patterns, each of probability ~1/256~.",
  "The size is ~10/256=5/128~, below the nominal 5%.");
ask("Catch the opposite direction","A reduction is being tested using D = reading − 40. Eight observations give P = 31 and Q = 5. The one-tailed critical value is 5. Which sum must be compared with 5? Enter its value.",
  tail,start(5,1),31,"A lower median requires a small positive column.",
  "For the preselected reduction use P, even though Q is smaller.",
  "Compare 31 with 5. Since 31 exceeds the cutoff there is insufficient evidence of a reduction.");
ask("Move beyond the cutoff","Of 256 null patterns for eight ranks, ten give Q at most 5 and another four give Q exactly 6. For an increase with Q = 6, calculate the exact p-value.",
  tail,start(6,0),"7/128","Include the boundary at six.",
  "Add the four new patterns to the ten more extreme ones.",
  "The probability is ~14/256=7/128~, above 0.05.");

section("Allow departures on either side",undefined,12,[21,22,24,26],
  "For ~H_1:m\\ne m_0~ use T and the two-tailed critical column. Under the null, reversing every sign exchanges P and Q. For disjoint extreme tails double the smaller tail probability. With eight readings the 5% two-tailed cutoff is 3.",
  ["A change in the specification","For eight readings, ~P=32~ and ~Q=4~ give ~T=4~. Each extreme tail contains seven of the 256 patterns. The probability for either change is ~14/256~, above 5%. An increase specified in advance would give ~7/256~, below 5%."]);
ask("Choose the two-tailed value","A two-sided test uses eight readings, P = 32 and Q = 4. Enter the observed value of T.",
  both,start(4,1),4,"No direction was specified in advance.",
  "Both a small P and a small Q support departure from the target.",
  "Use ~T=\\min(32,4)=4~.");
ask("Reflect a tail exactly","A sample of eight gives T = 4. Seven null patterns have Q at most 4. The equally large opposite tail is disjoint. Find the exact probability for either change.",
  both,start(4,1),"7/128","Reflect the seven patterns by reversing each sign.",
  "There are fourteen patterns split across the two tails.",
  "The probability is ~14/2^8=7/128~.");
ask("Find the two-sided cutoff","For eight ranks, five patterns have Q at most 3 and seven have Q at most 4. What is the largest T cutoff for a 5% two-sided test?",
  both,start(3,1),3,"Both extreme tails must fit inside the 5% budget.",
  "At 3 the probability is ~10/256~, whereas at 4 it is ~14/256~.",
  "Only the first is at most 0.05, so take 3.");
ask("Explain two different decisions","A sensor sample gives T = 4 for eight readings. The 5% two-sided critical value is 3. What can be concluded about departure from the target?",
  both,start(4,1),"There is insufficient evidence of a change","Use the two-sided column.",
  "The statistic exceeds the rejection cutoff, since ~4>3~.",
  "Do not reject the target median. This result does not establish equality.",
  ["The median is exactly on target","There is insufficient evidence of a change","The median has increased significantly","The median has decreased significantly"]);
ask("Check rejection at equality","There are eight readings and a two-sided alternative. P = 33 and Q = 3. Five null patterns have a specified rank sum at most 3. Calculate the exact two-sided probability.",
  both,start(3,1),"5/128","Use both sets of extreme patterns regardless of which sum is smaller.",
  "The observed T is 3. Each disjoint tail has five patterns.",
  "The resulting probability is ~10/256=5/128~. Reject at 5%.");
ask("Check the modelling assumption","A small sample is independent and continuous but comes from a strongly right-skewed population. The target is its median. Which procedure here avoids a symmetry assumption?",
  both,start(4,1),"Single-sample sign test","Decide whether large and small distances can be assigned fair signs.",
  "A correct median gives equally likely signs overall, but skewness can associate sign with distance.",
  "The sign test uses just the signs and is suitable without symmetry.",
  ["Matched-pairs signed-rank test","Single-sample signed-rank test","Single-sample sign test","Two-independent-sample rank-sum test"]);
ask("Investigate scale","Every deviation from the reference is multiplied by 2. The original rank sums were P = 41 and Q = 4. Enter the new P.",
  weight,start(3,1),41,"Look at the order of the absolute deviations.",
  "A common positive scale factor changes neither the ordering nor the signs.",
  "Every signed rank stays fixed, so P remains 41.");

section("Report a complete calibration test",undefined,7,[28,29,30],
  "State the population median, assumptions, hypotheses, signed sums, critical comparison and contextual decision. A significant result describes evidence about the centre. It gives no guarantee for the next individual reading.",
  ["Check eight independent fills","For a continuous symmetric fill distribution test a median of 40 ml against any change. The readings 41, 42, 37, 44, 45, 46, 47, 48 have signed ranks 1, 2, −3, 4, 5, 6, 7, 8. Thus ~P=33,Q=3~ and ~T=3~. At 5% the two-sided cutoff is 3, so reject. There is evidence that the population median fill differs from 40 ml."]);
ask("Exit · restore the missing sign","Eight fills in ml are 41, 42, 43, 44, 35, 46, 47 and 48. What signed rank does 35 receive about 40 ml?",
  both,start(5,1),-5,"The negative difference has magnitude five.",
  "The absolute deviations in collection order are 1 through 8.",
  "The fifth deviation lies below 40, giving signed rank −5.");
ask("Exit · total the other side","A sample of eight fills has exactly one negative deviation from 40 ml, at rank 5. Find P.",
  both,start(5,1),31,"Subtract the negative rank contribution.",
  "The ranks sum to 36 and Q is 5.",
  "It follows that ~P=36-5=31~.");
ask("Exit · interpret a quality check","Eight independent fills from a continuous symmetric population give P = 31 and Q = 5 about 40 ml. The supervisor preselected a two-sided test at 5%, with critical value 3. Which report is justified?",
  both,start(5,1),"Insufficient evidence that median fill differs from 40 ml","Compare the smaller sum with the specified cutoff.",
  "The observed value ~T=5~ exceeds 3, so the null is not rejected.",
  "The sample provides insufficient evidence of a departure in either direction. A later choice of a one-sided test would alter the planned procedure.",
  ["The median fill is certainly 40 ml","The median exceeds 40 ml at the planned level","The next fill will exceed 40 ml","Insufficient evidence that median fill differs from 40 ml"]);

export const fsNonparamSignedDeck=assemble(advancedLessons.find(l=>l.id==="fsNonparamSigned")!,groups,cards,{model:order,seed:start(4,0)},{
  hook:"Can eight positive readings in a sample of nine give different levels of evidence depending on the size of the single negative deviation?",
  objective:"Rank deviations from a proposed population median and justify a directional or two-sided decision using the exact signed-rank distribution.",
  success:"I can check the rank total, select the correct tail and distinguish a sample result from a population conclusion.",
  codes:"9231 Further Probability & Statistics · 4.4 Non-parametric tests · Single-sample signed ranks",
  homework:"Eight independent sheets from a continuous symmetric population have thicknesses 51, 48, 53, 54, 55, 56, 57 and 58 micrometres. Test a median of 50 against a higher median. Find both rank sums, enumerate negative subsets at least as favourable and report the exact probability and decision at 5%.",
  examples,notes:[
    ["Conditions","Use independent continuous observations with symmetry about the population median."],
    ["Order","Rank absolute differences and restore the original signs."],
    ["Check","P and Q add to the sum of the first n integers."],
    ["Direction","A higher median favours small Q and a lower median favours small P."],
    ["Two tails","Use the smaller sum and compare it with a two-tailed critical value."]
  ]
});
