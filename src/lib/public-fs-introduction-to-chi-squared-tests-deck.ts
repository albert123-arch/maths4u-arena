import {advancedLessons} from "./public-advanced-lessons";
import type {FSChiIntroductionModel} from "./public-fs-introduction-to-chi-squared-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSChiIntroductionModel>();
const counts="fsProbabilityCounts",weight="fsScaledDeparture",sum="fsSumContributions",curve="fsChiReference",kits="fsAllocationVerdict";
const start=(...v:number[])=>[...v,0];

section("Make the model predict counts",undefined,10,[1,2,4],
  "A goodness-of-fit test asks whether counts from independent observations are consistent with specified category probabilities. Each observation belongs in exactly one category. Write ~O_i~ for an observed count, ~p_i~ for the proposed probability and ~E_i=Np_i~ for the expected count in N trials. The expected counts add to N and can be fractional. Use unrounded values in calculations.",
  ["A three-zone target","A target is designed to give zones A, B and C probabilities in the ratio 1 to 2 to 1. The total weight is 4, so the probabilities are one quarter, one half and one quarter. For 60 independent shots the expected counts are 15, 30 and 15. An observed list 18, 24, 18 need not match these numbers exactly."]);
ask("Choose the null model","A sorting device is designed to send parcels to three lanes in the ratio 1 to 2 to 1. What should the null hypothesis specify?",
  counts,start(4,0),"The lane probabilities are 0.25, 0.50 and 0.25","Translate the claimed ratio into probabilities.",
  "The three weights total 4. Divide each by 4 to obtain the proposed probabilities.",
  "The hypothesis concerns the process. Individual samples can fluctuate even if its probabilities are correct.",
  ["The observed counts are always equal","The lane probabilities are 0.25, 0.50 and 0.25","Every sample has exactly the predicted counts","The three observed proportions define the null"]);
ask("Find the middle prediction","Eighty independent items are sorted with proposed probabilities 0.25, 0.50 and 0.25. What is the expected count in lane 2?",
  counts,start(6,0),40,"Multiply the total by the probability assigned to lane 2.",
  "Lane 2 has probability 0.50.",
  "Its expected frequency is ~80(0.50)=40~.");
ask("Recover the total","A proposed model gives a first-lane probability of one quarter. The expected first-lane count is 17.5. How many independent items are in the sample?",
  counts,start(5,0),70,"Reverse the expected frequency calculation.",
  "The equation is ~17.5=N/4~.",
  "Multiply by four to get 70. A fractional expectation is compatible with a whole sample size.");
ask("Keep an exact expectation","A spinner gives three equally likely outcomes. For 80 independent spins, find the exact expected frequency of the third outcome.",
  counts,start(6,1),"80/3","The exact probability is one third.",
  "Multiply 80 by ~1/3~.",
  "Use ~80/3~ throughout. Rounding all three expected counts to 27 would produce an impossible total of 81.");
ask("Check completeness","A survey records numbers of late days. Its proposed categories are 0, 1, 2 and more than 3. Which possible value is omitted?",
  counts,start(3,0),3,"Read the final category as a strict inequality.",
  "More than 3 begins at 4 because the counts are integers.",
  "Exactly 3 late days have been omitted. The final group could instead be 3 or more.");

section("Weight a discrepancy by its expectation",undefined,10,[6,7,9,10],
  "For one category the contribution is ~C_i=(O_i-E_i)^2/E_i~. The denominator is the expected frequency. Squaring measures discrepancy in either direction and avoids cancellation. Equal-sized discrepancies receive different weights when their expected counts differ. For the tests here, combine categories when needed so that every expected count is at least five.",
  ["Two groups move","Expected counts are 10, 20 and 30. Observed counts are 14, 20 and 26. Contributions are ~16/10~, 0 and ~16/30~. The first and last discrepancies have the same magnitude, but the first contribution is three times the last. Their total is ~32/15~."]);
ask("Calculate an excess","The observed count in a category is 16 and its expected count is 10. Find its contribution to the chi-squared statistic.",
  weight,start(6,0),"18/5","Square the difference and divide by the expected count.",
  "The excess is 6, so its square is 36.",
  "The contribution is ~36/10=18/5=3.6~.");
ask("Calculate a shortfall","A category is expected to contain 30 observations but contains 24. Find its contribution.",
  weight,start(6,0),"6/5","The sign of a discrepancy disappears on squaring.",
  "The discrepancy is ~24-30=-6~.",
  "Its contribution is ~(-6)^2/30=36/30=6/5~.");
ask("Choose the correct weight","One group has a discrepancy of 4 from an expectation of 10. Another has a discrepancy of 4 from an expectation of 20. Find the first contribution divided by the second.",
  weight,start(4,0),2,"The same squared discrepancy occurs in both terms.",
  "The contributions are ~16/10~ and ~16/20~.",
  "Their ratio is ~20/10=2~. The discrepancy carries more weight in the smaller expected group.");
ask("Move six observations","Expected counts are 10, 20 and 30. The observed counts are 10, 26 and 24. Calculate the full statistic.",
  weight,start(6,1),3,"Two groups differ from the predictions.",
  "The first contribution is zero. The other two are ~36/20=1.8~ and ~36/30=1.2~.",
  "Their sum is ~1.8+1.2=3~.");
ask("Recover the alternatives","A category with expected count 20 makes a contribution of 1.8. Give both possible observed counts.",
  weight,start(6,1),[14,26],"Undo the division and then take both square roots.",
  "The equation is ~(O-20)^2=1.8(20)=36~.",
  "Thus ~O-20=\\pm6~, giving 14 or 26.");

section("Add contributions without cancellation",undefined,11,[11,12,14,15],
  "The test statistic is ~X^2=\\sum (O_i-E_i)^2/E_i~. It cannot be negative. Zero occurs only when every observed count equals its expectation. If the totals agree, a useful independent check is ~X^2=\\sum O_i^2/E_i-N~. The number of observations matters as well as the observed proportions.",
  ["Four delivery windows","Eighty independent bookings are proposed to be equally likely in four windows. Observed counts are 26, 14, 16 and 24. With each expectation 20, the squared discrepancies are 36, 36, 16 and 16. Thus ~X^2=104/20=5.2~. The signed discrepancies would add to zero."]);
ask("Calculate a missing count","A sample of 80 bookings has four counts. Three are 26, 14 and 16. Find the remaining observed count.",
  sum,start(6,0),24,"The four groups cover every booking exactly once.",
  "The known counts total ~26+14+16=56~.",
  "Subtract from 80 to obtain 24.");
ask("Complete a four-group calculation","A fair four-sector machine is used 80 times. Its counts are 25, 15, 16 and 24. Calculate the goodness-of-fit statistic.",
  sum,start(5,0),"4.1","All the expected counts equal 20.",
  "The discrepancies are 5, −5, −4 and 4. Their squared values total ~25+25+16+16=82~.",
  "Each term is divided by 20, so ~X^2=82/20=4.1~.");
ask("Explain a zero sum","Observed and expected frequencies both total 80. A student calculates the sum of the signed differences as zero and declares a perfect fit. Which response is correct?",
  sum,start(7,0),"The signed sum is always zero when the totals agree","Write the sum as one total minus the other.",
  "By linearity ~\\sum(O_i-E_i)=\\sum O_i-\\sum E_i=0~.",
  "Positive and negative deviations cancel. Retain their individual squared and weighted values to measure the discrepancy.",
  ["The signed sum is always zero when the totals agree","A zero sum forces every group to match","Divide the signed sum by the sample size","Only negative discrepancies matter"]);
ask("Scale the evidence","A goodness-of-fit statistic is 5.2. A separate sample twice as large has exactly the same observed proportions and uses the same proposed probabilities. Find its statistic.",
  sum,start(6,1),"10.4","Both observed and expected counts double.",
  "For each group ~[2(O-E)]^2/(2E)=2(O-E)^2/E~.",
  "Every contribution doubles, so the new statistic is ~2(5.2)=10.4~. This refers to a larger independent sample, not duplicated records.");
ask("Use the alternative calculation","A sample contains 80 observations. For its proposed model, ~\\sum O_i^2/E_i=86.5~ and the expected frequencies total 80. Find the statistic.",
  sum,start(7,0),"6.5","Expand the square and use both totals.",
  "The sum of the expanded terms is ~\\sum O_i^2/E_i-2\\sum O_i+\\sum E_i~.",
  "Substitute to obtain ~86.5-160+80=6.5~.");

section("Choose a reference row and an upper tail",undefined,10,[16,17,19],
  "For a fully specified model with k final categories and a fixed total, use ~\\nu=k-1~ degrees of freedom. Estimating parameters from the same data can reduce this number further. Under the null and suitable sampling conditions the statistic is approximately chi-squared. Large discrepancies lie in its upper tail. A cumulative table uses column ~1-\\alpha~ for a test of size ~\\alpha~.",
  ["The same statistic on two rows","A statistic of 8 from three fully specified categories is compared with 5.991 on row 2 at 5%. Reject. With five categories, use row 4 and 9.488. Now 8 is below the boundary. The number of categories changes how much discrepancy is expected from chance."]);
ask("Count independent category totals","A fully specified goodness-of-fit model uses three final categories for 90 independent observations. How many degrees of freedom does the reference law have?",
  curve,start(6,0),2,"The sample total is fixed.",
  "After choosing the first two counts, the third must complete the total of 90.",
  "The reference row is ~3-1=2~. No parameters have been estimated.");
ask("Select a cumulative column","An upper-tail goodness-of-fit test uses a 1% level. A table gives probabilities to the left of its entries. Which probability column is required?",
  curve,start(5,1),"0.99","The upper area is 0.01.",
  "The cumulative area up to the boundary and the upper tail sum to one.",
  "Use ~1-0.01=0.99~. All rejection probability is on the right.");
ask("Explain the tail","The observed frequencies may be above or below their predictions. Why does the goodness-of-fit test nevertheless use an upper rejection tail?",
  curve,start(4,0),"Discrepancies of either sign increase the squared statistic","Examine the sign of each contribution.",
  "A negative discrepancy and a positive discrepancy of the same magnitude yield the same squared numerator.",
  "Both types of departure can increase the statistic. Large values provide evidence against the proposed probabilities.",
  ["Negative discrepancies are ignored","Discrepancies of either sign increase the squared statistic","All expected frequencies exceed all observations","The test statistic has a negative lower tail"]);
ask("Compare two rows","An observed statistic of 7 is compared at 5% with 5.991 for two degrees of freedom and 9.488 for four degrees of freedom. Which analysis rejects?",
  curve,start(5,0),"Only the analysis with two degrees of freedom","Compare the statistic with the relevant upper boundary on each row.",
  "The observed value is above 5.991 but below 9.488.",
  "Only row 2 gives rejection. The design determines which row actually applies.",
  ["Both","Only the analysis with four degrees of freedom","Only the analysis with two degrees of freedom","Neither"]);
ask("Bound a p-value","A test on row 2 gives ~X^2=7~. Critical values for upper probabilities 0.05 and 0.01 are 5.991 and 9.210. Which range contains the p-value?",
  curve,start(5,0),"0.01 < p < 0.05","The upper area falls as the cut moves to the right.",
  "The statistic lies strictly between the two tabulated values.",
  "The upper probability is therefore below 0.05 and above 0.01.",
  ["p > 0.95","0.05 < p < 0.10","p < 0.01","0.01 < p < 0.05"]);

section("Conduct an allocation investigation",undefined,12,[21,22,24,26],
  "A system assigns kits independently to three teams. The claim is that every team is equally likely. State the null probabilities and an alternative allowing at least one to differ. Check the expected counts, compute the statistic and compare with the correct boundary. State what the result means for the allocation model at the chosen level.",
  ["An initial run","In 90 assignments the counts are 38, 30 and 22. Each expected count is 30. The statistic is ~(64+0+64)/30=4.2666\\ldots~. With two degrees of freedom the upper 5% cut is 5.991. The run gives insufficient evidence against equal assignment probabilities."]);
ask("State the alternative","A kit allocator claims all three probabilities are one third. Which alternative is appropriate for a general goodness-of-fit test?",
  kits,start(5,0),"At least one assignment probability differs from one third","The alternative includes any departure from the proposed distribution.",
  "The null specifies all three probabilities. Its negation requires at least one of these specifications to fail.",
  "There is no need to predict which team receives too many kits.",
  ["Every probability is greater than one third","Team 1 alone has probability zero","At least one assignment probability differs from one third","The observed counts cannot be equal"]);
ask("Check the expected count condition","The proposed probabilities are equal across three teams. For 90 independent assignments what is the smallest expected frequency?",
  kits,start(5,0),30,"Use the proposed model for the condition.",
  "Each expected count is ~90/3=30~.",
  "The minimum is 30, so all three exceed the required minimum of 5.");
ask("Recover the discrepancy","The three observed counts are 40, 30 and 20 and all expected counts are 30. Give the statistic as an exact fraction.",
  kits,start(5,0),"20/3","Two groups have discrepancies of magnitude ten.",
  "The contributions are ~100/30~, 0 and ~100/30~.",
  "The total is ~200/30=20/3~.");
ask("Report across two levels","For equal probabilities on three teams the statistic is ~20/3~. The 5% and 1% upper cuts are 5.991 and 9.210. Which conclusion follows?",
  kits,start(5,0),"Reject the equal allocation model at 5% only","Compare the unrounded statistic with both entries.",
  "The statistic is approximately 6.667, above 5.991 but below 9.210.",
  "The data give evidence of unequal probabilities at 5%. They do not meet the stricter 1% requirement.",
  ["Reject at both levels","Reject the equal allocation model at 5% only","Reject at 1% only","Retain the model at both levels"]);
ask("Evaluate a stronger departure","The counts become 42, 30 and 18 from 90 assignments. Find the statistic for the equal probability model.",
  kits,start(7,1),"9.6","The nonzero discrepancies are now 12 and −12.",
  "The expected counts remain 30. The new contributions total ~2(12^2)/30~.",
  "This gives 9.6, just above the 1% critical value of 9.210.");
ask("Identify a design problem","A team copies each of 90 original kit assignments into a second row and treats the resulting list as 180 independent assignments. Why is this invalid?",
  kits,start(6,0),"A duplicate supplies no new independent observation","Trace each row back to the actual allocation event.",
  "The copied result is determined by its original. The observations are dependent.",
  "Duplicating all records would double the calculated statistic without collecting new evidence. Use the original independent events.",
  ["A duplicate supplies no new independent observation","A chi-squared test requires an odd total","All expected counts would become too small","The number of teams would double"]);
ask("Avoid a claim of proof","A valid test gives a statistic below the 5% boundary. What can be said about the proposed allocation probabilities?",
  kits,start(1,0),"There is insufficient evidence against the proposed model at 5%","A sample can be consistent with more than one model.",
  "The discrepancy lies outside the rejection region.",
  "The test does not prove exact probabilities or guarantee the mechanism is fair. It finds insufficient evidence against this claim.",
  ["The mechanism is certainly fair","All observed counts must equal their expectations","There is insufficient evidence against the proposed model at 5%","Each assignment probability equals its sample proportion"]);

section("Complete an independent audit",undefined,7,[28,29,30],
  "A clear report states the proposed category probabilities and the alternative, then shows expected counts, contributions, total statistic, reference row and upper boundary. Finish with evidence about the named process. Rejection of a distribution alone does not identify the cause of a departure.",
  ["A colour selector","A random selector is intended to give four equally likely colours. In 80 trials the counts are 28, 12, 16 and 24. Each expectation is 20. The statistic is ~(64+64+16+16)/20=8~. Use three degrees of freedom and the 5% upper cut of 7.815. The data give evidence against equal selection probabilities."]);
ask("Exit · model the deliveries","A delivery service claims that morning, afternoon and evening slots are equally likely. In 90 independent bookings the counts are 41, 30 and 19. Find the expected evening count.",
  kits,start(6,0),30,"The null claim fixes all three probabilities.",
  "Evening has probability ~1/3~ under the proposed model.",
  "The expected frequency is ~90/3=30~, regardless of the observed 19.");
ask("Exit · find the statistic","The observed delivery counts are 41, 30 and 19. Expected frequencies are 30 each. Calculate the statistic to three decimal places.",
  kits,start(6,0),"8.067","Use the two squared differences of 121.",
  "The sum is ~(121+0+121)/30=242/30~.",
  "This is ~8.0666\\ldots~, which rounds to 8.067.","precision");
ask("Exit · report in context","A fully specified equal-slot model has three categories and gives a statistic of 8.067. All expected counts are 30. The upper 5% entry on row 2 is 5.991. Which report is justified?",
  kits,start(6,0),"There is evidence against equal booking probabilities at 5%","Use the upper tail with three groups and a fixed total.",
  "The reference row is ~3-1=2~. The statistic exceeds 5.991.",
  "Reject the proposed model at 5%. The data give evidence against equal booking probabilities without identifying why they differ.",
  ["The evening slot is never available","There is evidence against equal booking probabilities at 5%","The model is proved correct","The service deliberately changes bookings"]);

export const fsChiIntroductionDeck=assemble(advancedLessons.find(l=>l.id==="fsChiIntroduction")!,groups,cards,{model:counts,seed:start(4,0)},{
  hook:"A shortfall of six looks the same in two groups. Why might it contribute three times as much evidence against the model in one group?",
  objective:"Translate a probability model into expected frequencies, calculate a chi-squared statistic and interpret its upper-tail comparison.",
  success:"I can check categories and counts, explain the weights and state a conclusion about the model at the chosen level.",
  codes:"9231 Further Probability & Statistics · 4.3 Chi-squared tests · Goodness of fit",
  homework:"A dispenser should produce three colours in proportions 1 to 2 to 1. In 120 independent selections the observed counts are 39, 57 and 24. Find all expected frequencies. Calculate the statistic. Compare it with 5.991 at 5% using the correct row and explain what the result says about the claim.",
  examples,notes:[
    ["Model","State probabilities for categories covering each observation once."],
    ["Counts","Multiply each proposed probability by the sample total."],
    ["Contributions","Divide every squared discrepancy by its own expected count."],
    ["Reference","Use final categories and the appropriate upper-tail entry."],
    ["Conclusion","Explain the strength of evidence about the proposed distribution."]
  ]
});
