import {advancedLessons} from "./public-advanced-lessons";
import type {FSNonparamSignedNormalModel} from "./public-fs-signed-rank-normal-approximation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSNonparamSignedNormalModel>();
const parts="fsRankParts",spread="fsRankSpread",upper="fsRankUpperEdge",mirror="fsRankMirror",both="fsRankBothEdges";
const start=(...v:number[])=>[...v,0];

section("Build a rank sum from fair signs",undefined,10,[1,2,4],
  "Let ~D~ be an observation minus the proposed median, or one change per matched pair. Assume independent continuous differences symmetric about zero under the null, with no zeros or tied distances. Rank ~|D|~. Add the positive ranks to get P and the negative rank magnitudes to get Q. Given the distances, each sign is independently positive with probability one half.",
  ["How much does one rank contribute?","Let ~X_r~ be the contribution of rank r to P. It is 0 or r with equal probability. For rank 6 the mean is 3. The two possible deviations from 3 are −3 and 3, so the variance is 9. In general the mean is ~r/2~ and the variance is ~r^2/4~."]);
ask("Condition on the distances","With six independent differences from a continuous symmetric null population, the largest absolute difference has rank 6. What is the probability that this rank contributes six to P?",
  parts,start(4,0),"1/2","Ask which sign places the rank in P.",
  "The largest distance fixes the rank but leaves its direction undetermined.",
  "By symmetry either sign is equally likely. The positive sign contributes 6, with probability ~1/2~.");
ask("Average the possible contributions","Rank 5 contributes 0 or 5 to the positive rank sum, each with probability one half. Find its expected contribution.",
  parts,start(4,0),"2.5","Use the probability of each value.",
  "The expected value is ~0(1/2)+5(1/2)~.",
  "This equals 2.5 rank units, even though neither possible contribution is 2.5.");
ask("Calculate a contribution variance","In the fair-sign model, rank 8 contributes either 0 or 8. What variance does this one rank contribute to P?",
  parts,start(6,1),16,"Square the distances from the expected contribution.",
  "The expected contribution is 4. The two deviations from it are −4 and 4.",
  "Both squared deviations are 16, so their mean is also 16.");
ask("Add six expected contributions","Find the mean of the positive rank sum with six independent fair signs and ranks 1 to 6.",
  parts,start(4,0),"10.5","Each rank contributes half its value on average.",
  "The six ranks total ~6(7)/2=21~.",
  "Add their expected contributions to obtain ~21/2=10.5~.");
ask("Check the variability of a small sum","For ranks 1 to 6 under the symmetric null, calculate the variance of P. Use the independence of the six signs.",
  parts,start(4,1),"22.75","Add the individual variances.",
  "The sum of the squared ranks is ~1+4+9+16+25+36=91~.",
  "Each rank contributes one quarter of its square to the variance, giving ~91/4=22.75~.");

section("Choose the correct normal variable",undefined,10,[6,7,9,10],
  "For a large sample approximate P or Q by ~Y\\sim\\mathrm{N}(\\mu,\\sigma^2)~. The fair-sign model gives ~\\mu=n(n+1)/4~ and ~\\sigma^2=n(n+1)(2n+1)/24~. The signed-rank table ends at 20 observations. Use exact values for small samples unless an approximation is requested.",
  ["A sample of 24","The 24 ranks total 300. The null mean of P is ~24(25)/4=150~ and its variance is ~24(25)(49)/24=1225~. The standard deviation is 35. A band extending one standard deviation either side of the mean runs from 115 to 185."]);
ask("Specify a normal model","A signed-rank study uses 24 independent paired changes. Give the null mean and variance of P in that order.",
  spread,start(3,0),[150,1225],"Use the pair count for n.",
  "The mean is ~24(25)/4=150~.",
  "The variance is ~24(25)(49)/24=1225~. The model uses the variance as its second parameter.","ordered");
ask("Choose the standardising divisor","For a signed-rank sum with mean 150 and variance 1225, what number divides the centred boundary in the z calculation?",
  spread,start(3,0),35,"Find the standard deviation first.",
  "A standard score measures distance in standard deviations.",
  "The divisor is ~\\sqrt{1225}=35~.");
ask("Locate a wider band","For the normal model of P with 24 ranks, enter the lower and upper limits two standard deviations from the centre, in that order.",
  spread,start(3,1),[80,220],"Start at 150 and move twice 35 in each direction.",
  "Two standard deviations have width ~2(35)=70~ on one side.",
  "The limits are ~150-70=80~ and ~150+70=220~.","ordered");
ask("Reject an unsuitable model","An analyst wants to approximate ~T=\\min(P,Q)~ directly by the same normal law used for P. For n = 24, why is this inappropriate?",
  spread,start(3,0),"T cannot exceed 150","Check the largest possible smaller sum when the total is 300.",
  "Since ~P+Q=300~, at least one sum must be at most 150.",
  "T is therefore at most 150. The suggested normal law places half of its mass above 150. Approximate one individual sum instead.",
  ["P and Q are always equal","T cannot exceed 150","T has no possible integer values","The variance of P is zero"]);
ask("Adapt to another sample size","A reader collects 25 independent continuous measurements with distinct distances from the proposed median. Find the null mean of Q.",
  spread,start(4,0),"162.5","Under symmetry Q and P have the same null mean.",
  "The ranks total ~25(26)/2=325~.",
  "Q has expected value ~325/2=162.5~.");

section("Include the observed upper rank sum",undefined,11,[11,12,14,15],
  "For an increase, large P supports the alternative. The event ~P\\ge p_0~ includes the whole unit cell around the observed integer ~p_0~. Start the normal tail at ~p_0-0.5~. Write ~\\Phi~ for the standard normal cumulative distribution function.",
  ["New battery capacity","For 24 cells test a proposed median of 80 units against a higher median. With ~D=X-80~ and ~P=208~, start at 207.5. Thus ~z=(207.5-150)/35=23/14~. The upper area is approximately 0.05021. There is insufficient evidence of an increase at 5%. Rounding z too soon can change a borderline conclusion."]);
ask("Correct the lower edge of an upper tail","In the battery study an increase is predicted. The observed positive rank sum is 208. Which numerical boundary starts the normal area for P at least 208?",
  upper,start(4,0),"207.5","The integer 208 represents an interval one unit wide.",
  "The interval runs from 207.5 to 208.5.",
  "Include the entire interval by starting at the lower edge 207.5.");
ask("Keep the score exact","The corrected upper boundary is 207.5 for a normal model with mean 150 and standard deviation 35. Give the exact standardised boundary.",
  upper,start(4,0),"23/14","Subtract the mean before dividing.",
  "The centred boundary is ~207.5-150=57.5~.",
  "The score is ~57.5/35=115/70=23/14~.");
ask("Calculate the upper probability","For 24 observations a corrected upper test gives ~z=23/14~. Use a normal calculator to find the approximate p-value to five decimal places.",
  upper,start(4,0),"0.05021","A cumulative function gives the area on the left.",
  "Retain the fraction in ~1-\\Phi(23/14)~.",
  "The area is about 0.05020625, which rounds to 0.05021.","precision");
ask("Explain the decision change","The battery data give an upper probability of 0.05021 with the continuity correction and 0.04875 without it. What should the planned corrected 5% test report?",
  upper,start(4,0),"Insufficient evidence of higher median capacity","Use the calculation that includes all of the observed rank sum.",
  "Starting at 207.5 includes more probability than starting at 208.",
  "The corrected probability exceeds 0.05. Do not reject the proposed median of 80 units.",
  ["Every battery has improved","Significant evidence because 0.04875 is smaller","Insufficient evidence of higher median capacity","The population median is exactly 80 units"]);
ask("Locate the first rejecting integer","A 5% upper-tail test uses ~Y\\sim\\mathrm{N}(150,35^2)~ and a critical standard score of 1.64485. With continuity correction, what is the smallest integer P in the approximate rejection region?",
  upper,start(5,0),209,"Solve for the observed integer, including the half step.",
  "Require ~(P-0.5-150)/35\\ge1.64485~, so ~P\\ge208.06975~.",
  "The first possible integer is 209. A value of 208 falls just short.");

section("Reflect a lower tail into an upper tail",undefined,10,[16,17,19],
  "For matched times let ~D~ be new minus old. A reduction favours small P. For ~P\\le p_0~ use the upper edge ~p_0+0.5~. The same event can be expressed using the complementary sum Q. Only one tail is needed for a planned reduction.",
  ["A faster packing method","Twenty-four independent jobs have continuous symmetric changes and ~P=92~. Under a zero median change, use ~z=(92.5-150)/35=-23/14~. Equivalently ~Q=208~ and its upper boundary is 207.5. Both give approximately 0.05021, so there is insufficient evidence of a median saving at 5%."]);
ask("Correct a lower boundary","With 24 paired readings a reduction in new minus old time is predicted. The positive rank sum is 92. Give the normal boundary for P at most 92.",
  mirror,start(4,0),"92.5","Use the right edge of the last included cell.",
  "The cell centred at 92 extends half a unit to the right.",
  "The required area ends at ~92+0.5=92.5~.");
ask("Replace the positive rank total","When 24 paired changes give P = 92, calculate Q and the corrected lower boundary of its equivalent upper tail, in that order.",
  mirror,start(4,1),[208,207.5],"The rank total is fixed at 300.",
  "The event ~P\\le92~ is identical to ~Q\\ge300-92=208~.",
  "For Q the normal area starts at ~208-0.5=207.5~.","ordered");
ask("Decide whether two areas should be added","An analyst calculates the lower-tail probability for P and the upper-tail probability for Q in the same test for a reduction. Both are 0.05021. How should these results be used?",
  mirror,start(4,1),"Use either probability once","Express both events using the same variable.",
  "A small P is exactly equivalent to a correspondingly large Q.",
  "The two areas describe one event. Adding them would count it twice.",
  ["Multiply the probabilities","Add the two probabilities","Use either probability once","Choose whichever value is larger"]);
ask("Standardise a second saving","For 24 independent matched delivery times the positive rank sum for new minus old is 104. Find the corrected standard score for the lower tail.",
  mirror,start(6,0),"-1.3","Include all of the cell centred at 104.",
  "The boundary for a reduction is ~104+0.5=104.5~.",
  "The standard score is ~(104.5-150)/35=-1.3~.");
ask("Recover a sum from its score","In the 24-pair model a corrected lower-tail standard score equals −1.3. Find the original integer P.",
  mirror,start(6,0),104,"Recover the boundary and then undo the correction.",
  "The boundary is ~150+35(-1.3)=104.5~.",
  "For a lower tail this is P plus half a unit. Hence ~P=104~.");

section("Test for change in either direction",undefined,12,[21,22,24,26],
  "For a two-sided alternative use the more extreme side of the observed individual sum and reflect its corrected boundary about the null mean. Double the smaller corrected tail probability, with an upper limit of 1. Check the direction and significance level before drawing a conclusion.",
  ["A change in coating thickness","For 24 panels a two-sided test gives ~P=219~ and ~Q=81~. On the scale of P the two tails start at 218.5 and end at 81.5 respectively. The positive score is ~68.5/35~. The combined area ~2[1-\\Phi(68.5/35)]~ is approximately 0.05033, just above 5%."]);
ask("Locate both edges on the same axis","For a two-sided study of 24 panels the observed P is 219. Enter the lower-tail and upper-tail normal boundaries in increasing order.",
  both,start(4,1),[81.5,218.5],"Reflect the corrected upper edge about 150.",
  "The upper tail starts at ~219-0.5=218.5~.",
  "The reflected boundary is ~300-218.5=81.5~. The requested order is 81.5 then 218.5.","ordered");
ask("Use both areas","For a two-sided test with 24 ranks the corrected boundaries are 81.5 and 218.5. Calculate the approximate p-value to five decimal places using the normal model with mean 150 and standard deviation 35.",
  both,start(4,1),"0.05033","Double one tail before rounding.",
  "Each tail has probability ~1-\\Phi(68.5/35)~.",
  "The combined area is approximately 0.050331, giving 0.05033 to five decimal places.","precision");
ask("Avoid rounding to the decision level","The planned two-sided 5% test gives an approximate p-value of 0.05033. A display limited to two decimal places shows 0.05. What is the defensible conclusion?",
  both,start(4,1),"Do not reject using the more precise value","Compare before rounding for presentation.",
  "The more precise probability 0.05033 exceeds the level 0.05.",
  "The sample provides insufficient evidence of a change. The shorter display loses the distinction.",
  ["Reject because the display shows equality","Do not reject using the more precise value","Switch to one tail after seeing the result","The two population medians must agree"]);
ask("Predict the effect of a different alternative","A positive rank total of 219 gives a corrected upper probability of 0.025165 and a two-sided probability of 0.05033. Which planned question would give a significant result at 5%?",
  both,start(4,0),"Only a preselected increase","Match the tail to the question asked before sampling.",
  "For an increase, ~0.025165<0.05~. For any change, ~0.05033>0.05~.",
  "Only the preselected increase gives a rejection. The alternative cannot be changed to suit the sample.",
  ["Any change only","Both questions","Only a preselected increase","Neither question"]);
ask("Calculate a larger score","With n = 24 and P = 224, find the positive corrected standard score used for a two-sided test.",
  both,start(5,1),"2.1","Use the near edge of the upper tail.",
  "Begin at ~224-0.5=223.5~.",
  "Standardising gives ~(223.5-150)/35=2.1~.");
ask("Find the lower rejection limit","For ~Y\\sim\\mathrm{N}(150,35^2)~ use the two-sided 5% critical scores ~\\pm1.96~. Find the largest integer P in the lower rejection region after continuity correction.",
  both,start(4,1),80,"The lower probability includes the whole final cell.",
  "Require ~P+0.5\\le150-1.96(35)=81.4~.",
  "Thus ~P\\le80.9~, so the largest permissible integer is 80.");
ask("Complete the two rejection regions","In the same 24-rank model the two-sided 5% lower rejection region is P at most 80. Find the smallest P in the upper region by symmetry.",
  both,start(4,1),220,"Reflect the integer endpoint about the mean.",
  "The constant sum of the two rank columns is 300.",
  "Reflecting 80 gives ~300-80=220~. The upper region begins at 220.");

section("Report the paired result",undefined,7,[28,29,30],
  "Define one difference per pair. Check independence, continuity and symmetry of the differences. State a null median change of zero and the planned alternative. Use one signed-rank sum for the normal approximation, include the half step and interpret the evidence in context.",
  ["Two methods of sorting parcels","Twenty-four independent matched trials give P = 76 for new minus old time. Assume continuous symmetric differences. Test for any change. The lower boundary 76.5 gives ~z=-2.1~. The approximate two-sided probability is ~2\\Phi(-2.1)=0.03573~ to five decimal places. There is evidence at 5% that the median paired time difference is nonzero."]);
ask("Exit · identify the trial count","Forty-eight readings come from testing each of 24 parcels with two methods. For the signed-rank normal approximation, how many ranks are used when there are no zero changes or tied magnitudes?",
  spread,start(3,0),24,"Each pair gives a single signed difference.",
  "Subtract the two times for each parcel.",
  "There are 24 resulting differences to rank.");
ask("Exit · recover the observed smaller sum","A paired comparison uses 24 differences and records P = 224. Find the negative rank magnitude total.",
  both,start(5,1),76,"Check the sum of both columns.",
  "The full rank total is ~24(25)/2=300~.",
  "The other column has ~Q=300-224=76~.");
ask("Exit · state the scope of the evidence","For 24 independent pairs, test a zero median difference in sorting time against any change. The corrected two-sided probability is 0.03573. Which conclusion is justified at 5% under the continuous symmetric model?",
  both,start(5,1),"There is evidence of a nonzero population median paired difference","The significance level concerns the population claim.",
  "The calculated probability is below 0.05, so reject a zero median change.",
  "The conclusion concerns the population median change. It cannot guarantee the outcome for every parcel.",
  ["Every future pair will differ in the same direction","The probability of a true null is 0.03573","There is evidence of a nonzero population median paired difference","The population mean has changed by 3.573 seconds"]);

export const fsNonparamSignedNormalDeck=assemble(advancedLessons.find(l=>l.id==="fsNonparamSignedNormal")!,groups,cards,{model:parts,seed:start(4,0)},{
  hook:"A team obtains a probability just above 5%. How could half a rank unit change its recommendation?",
  objective:"Build the null mean and variance of one signed-rank sum and use a continuity-corrected normal model to test one-sided and two-sided claims.",
  success:"I can select the correct sum, justify both half steps and explain a close decision without premature rounding.",
  codes:"9231 Further Probability & Statistics · 4.4 Non-parametric tests · Normal approximation for a signed-rank sum",
  homework:"Twenty-four independent matched journeys give a positive rank total of 86 for new minus old travel time. Assume continuous symmetric differences, with no ties or zeros. State the hypotheses for a reduction. Calculate the corrected lower probability and confirm it using Q. Report the 5% decision and compare it with a separately planned two-sided test.",
  examples,notes:[
    ["Conditions","Use one continuous symmetric deviation per independent unit."],
    ["Moments","Add half of each rank for the mean and a quarter of its square for the variance."],
    ["Variable","The normal approximation applies to one rank sum, P or Q."],
    ["Boundary","Subtract half a unit for an inclusive upper tail and add half for a lower tail."],
    ["Direction","Equivalent events expressed in P and Q count once. Two tails of one sum are distinct."]
  ]
});
