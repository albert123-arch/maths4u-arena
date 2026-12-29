import {advancedLessons} from "./public-advanced-lessons";
import type {FSChiContinuousModel} from "./public-fs-continuous-goodness-of-fit-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSChiContinuousModel>();
const flat="fsWidthCounts",slope="fsSlopeCounts",cdf="fsOpenCurve",pool="fsPoolDensity",compare="fsCompareDensity";
const start=(...v:number[])=>[...v,0];

section("Turn interval widths into expected counts",undefined,10,[1,2,4],
  "For a continuous variable with density f and cumulative distribution function F the probability in a class from a to b is ~\\int_a^b f(x)\\,dx=F(b)-F(a)~. Multiplying by the independent sample size N gives the expected frequency. Let each observation belong to one class. Including an endpoint has no effect on the continuous model probability.",
  ["A uniformly placed marker","Under a uniform law from 0 to 10, a marker has density 0.1 throughout that range. For 120 placements, boundaries 0, 2, 5 and 10 give probabilities 0.2, 0.3 and 0.5. The expected counts 24, 36 and 60 sum to 120. The final interval is widest and has the largest expected count."]);
ask("Move a fixed width","A marker is uniform on a scale from 0 to 10. In 120 independent placements, how many are expected from 3 to 4?",
  flat,start(3,0),12,"Find the fraction of the entire scale covered.",
  "The interval has width ~4-3=1~. Its probability is ~1/10~.",
  "Multiply by 120 to obtain 12 placements.");
ask("Use unequal widths","Under a uniform law from 0 to 10, 120 values are grouped at boundaries 0, 2, 5 and 10. Enter the expected counts in increasing interval order.",
  flat,start(0,1),[24,36,60],"Use each width once.",
  "The three widths are 2, 3 and 5. Each unit of width carries an expectation of ~120/10=12~.",
  "Multiplication gives 24, 36 and 60. Their sum is 120.","ordered");
ask("Recover a boundary","In 120 uniform placements on 0 to 10 the interval from 2 to b has expected frequency 48. Find b.",
  flat,start(2,1),6,"Find the width before the endpoint.",
  "The required probability is ~48/120=0.4~.",
  "The interval has length ~10(0.4)=4~, so ~b=2+4=6~.");
ask("Test the counts on a scale","A specified continuous uniform model gives expected frequencies 24, 36 and 60. Observed counts are 30, 30 and 60. Find the statistic for the grouped data.",
  flat,start(4,1),"5/2","Use the expected frequency of each group separately.",
  "Only the first two groups differ from expectation. Their differences are 6 and −6.",
  "The statistic is ~36/24+36/36=5/2~.");
ask("Check the support first","An exact value of 10.4 is recorded. The proposed uniform law is supported only from 0 to 10. Measurements have been verified and there is no rounding. What should be concluded?",
  flat,start(8,1),"The value is incompatible with the proposed support","Consider the whole interval above 10.",
  "The proposed model assigns probability zero to all values above 10.",
  "This verified observation contradicts the model. A chi-squared term with zero expectation is undefined.",
  ["Ignore this observation","The value is incompatible with the proposed support","Include a term with denominator zero","Move the value into the last interval"]);

section("Integrate a changing density",undefined,10,[6,7,9,10],
  "Equal class widths need not produce equal probabilities. The height of a density describes how mass is distributed locally. For ~f(x)=2x~ on the unit interval the cumulative probability is ~F(x)=x^2~ there. The area on ~[a,b]~ is therefore ~b^2-a^2~.",
  ["Two bands of the same width","For 100 readings with density ~2x~ on 0 to 1, the band from 0.2 to 0.4 has expectation ~100(0.16-0.04)=12~. The band from 0.6 to 0.8 has expectation ~100(0.64-0.36)=28~. The second band has higher density throughout, even though both widths are 0.2."]);
ask("Read area instead of height","A proposed density is ~2x~ for ~0\\le x\\le1~ and zero elsewhere. Find the probability from 0.2 to 0.4.",
  slope,start(2,1),"3/25","Evaluate the antiderivative at both endpoints.",
  "Integrate ~2x~ to obtain ~x^2~.",
  "Subtract ~0.4^2-0.2^2=0.12=3/25~.");
ask("Shift the interval right","For 100 independent values with density ~2x~ on the unit interval, calculate the expected count from 0.6 to 0.8.",
  slope,start(6,1),28,"Use both cumulative probabilities.",
  "The class probability is ~0.8^2-0.6^2=0.28~.",
  "The expected count is ~100(0.28)=28~.");
ask("Locate a sparse group","Under the same density ~f(x)=2x~ on 0 to 1, find the expected frequency from 0 to 0.2 in a sample of 100.",
  slope,start(0,1),4,"The shaded region forms a triangle.",
  "The triangle has base 0.2 and height 0.4, so its area is 0.04.",
  "The expectation is 4. This class needs to be combined before testing.");
ask("Choose a boundary by area","The density is ~2x~ on 0 to 1. With 100 observations, what upper boundary b gives the interval from zero to b an expected count of 25?",
  slope,start(3,1),"1/2","Set the cumulative probability equal to one quarter.",
  "The equation is ~100b^2=25~.",
  "Only the nonnegative root belongs to the support, so ~b=1/2~.");
ask("Distinguish height and probability","A density has height 1.6 at x = 0.8. The distribution is continuous. Which statement is true?",
  slope,start(8,0),"The height can exceed one while the point probability is zero","Probability belongs to area.",
  "A density can be greater than one provided the total area is one.",
  "A single point has zero width and hence probability zero.",
  ["The point has probability 1.6","The whole density is invalid","The height can exceed one while the point probability is zero","All nearby values have zero probability"]);

section("Read the last class from a cumulative curve",undefined,11,[11,12,14,15],
  "For a nonnegative continuous wait with ~F(x)=1-2^{-x}~ when ~x\\ge0~, the chance of waiting at least a is ~1-F(a)=2^{-a}~. The full upper tail extends past any time shown on the graph. Use differences in heights on a cumulative graph and areas on a density graph.",
  ["A queue that halves every minute","Among 160 independent waits, the expected count from minute 3 to minute 4 is ~160(F(4)-F(3))=160(1/8-1/16)=10~. The expected count for all waits from minute 3 onwards is ~160/8=20~. Ten expected waits beyond minute 4 account for the difference."]);
ask("Subtract two cumulative heights","For ~F(x)=1-2^{-x}~ on the nonnegative axis find ~P(3\\le X<4)~.",
  cdf,start(3,0),"1/16","Find F at 4 and then at 3.",
  "The heights are ~15/16~ and ~7/8~.",
  "Subtract to get ~15/16-14/16=1/16~.");
ask("Keep the unbounded tail","There are 160 independent waits with ~F(x)=1-2^{-x}~ for nonnegative x. How many are expected to last three minutes or longer?",
  cdf,start(3,1),20,"Use the complement at 3.",
  "The probability is ~1-F(3)=2^{-3}=1/8~.",
  "The predicted count is 20. No upper endpoint is imposed.");
ask("Identify the last safe integer cut","For 160 observations, a proposed survival probability is ~P(X\\ge a)=2^{-a}~ for nonnegative a. Find the largest integer a for which the open upper class has expected count at least five.",
  cdf,start(5,1),5,"An increase of one halves the tail.",
  "Require ~160/2^a\\ge5~, or ~2^a\\le32~.",
  "The largest possible integer is 5, which gives expectation exactly 5.");
ask("Repair the final two classes","In 160 observations with ~P(X\\ge a)=2^{-a}~, the last classes are 5 to below 6 and 6 onwards. Calculate the expected frequency of their union.",
  cdf,start(5,0),5,"Add their probabilities or use a single tail.",
  "Both classes have probability ~1/64~. Their separate expectations are 2.5 each.",
  "The combined class covers all waits from 5 onwards and has expectation 5.");
ask("Account for a missing tail","A proposed model gives probabilities 0.50, 0.25 and 0.125 in three consecutive intervals starting from the bottom of its support. For 160 independent observations, what expected frequency is missing above the third interval?",
  cdf,start(3,1),20,"Every possible observation must be included.",
  "The stated probabilities sum to 0.875, leaving 0.125.",
  "The final class has expectation ~160(0.125)=20~, even if its observed count is zero.");

section("Group adjacent areas before the test",undefined,10,[16,17,19],
  "Suppose the specified density is ~(4-x)/8~ on 0 to 4 and zero elsewhere. It decreases linearly to zero. Use its cumulative function ~x/2-x^2/16~ on the support. For an expected count below five, combine neighbouring intervals in the observed and expected rows. Use the number of surviving groups.",
  ["A light upper tail","For 64 readings in four unit intervals the model predicts 28, 20, 12 and 4. The final expectation needs attention. For observed counts 33, 15, 10 and 6 the final rows are 33, 15, 16 and 28, 20, 16. The statistic is ~25/28+25/20=15/7~. There are two degrees of freedom and the 5% cut is 5.991. There is insufficient evidence against the specified decreasing density."]);
ask("Measure the last triangle","A density is ~(4-x)/8~ from 0 to 4 and zero elsewhere. In a sample of 64, find the expected count in the interval from 3 to 4.",
  pool,start(4,0),4,"Use the triangle under the last segment.",
  "The base has length 1. The initial height is ~1/8~ and the final height is zero.",
  "The area is ~1/16~, so the expected count is ~64/16=4~.");
ask("Join the right intervals","For a decreasing density the observed unit-interval counts are 33, 15, 10, 6. Expected frequencies are 28, 20, 12, 4. Give the observed and expected totals from 2 to 4, in that order.",
  pool,start(4,1),[16,16],"Merge the same two intervals in each row.",
  "The observed total is ~10+6=16~.",
  "The expected total is ~12+4=16~. The combined group contributes zero.","ordered");
ask("Calculate a larger discrepancy","The final observed frequencies for a decreasing density test are 37, 11 and 16 against expectations 28, 20 and 16. Find the exact statistic.",
  pool,start(8,1),"243/35","Use the final row exactly as given. The last group has no discrepancy.",
  "The final deviations are 9, −9 and 0.",
  "Combine ~81(1/28+1/20)=81(3/35)=243/35~.");
ask("Avoid using the old row","Four original intervals are reduced to three for a specified continuous model. The statistic is 6.943. The 5% upper cuts are 5.991 on row 2 and 7.815 on row 3. What follows?",
  pool,start(8,1),"Reject the specified density using row 2","Count the groups actually used in the sum.",
  "No model parameters were estimated. The three final groups give two degrees of freedom.",
  "Since ~6.943>5.991~, reject this proposed model at 5%.",
  ["Use row 3 and do not reject","Reject the specified density using row 2","Subtract a degree for each endpoint","The frequency condition still fails"]);
ask("Treat an empty impossible interval","A continuous law has support from 0 to 4. An extra interval above 4 contains no observations and has model probability zero. How should that interval enter a chi-squared statistic?",
  pool,start(5,1),"Omit it from the calculation and the group count","Check the denominator before forming the term.",
  "There is no expected mass in this interval and no observation there.",
  "The expression ~0/0~ is undefined. This impossible, empty class supplies no information and contributes no degree of freedom.",
  ["Count it as an extra class with term zero","Replace its expectation by five","Omit it from the calculation and the group count","Give it the last observed count"]);

section("Compare shapes on the same support",undefined,12,[21,22,24,26],
  "A claim about the entire distribution can be checked using a chosen set of intervals. Rejection indicates a discrepancy in the grouped probabilities. Non-rejection cannot guarantee the exact shape inside each interval. Compare two possible models to understand their predictions, and plan a formal test before using the data.",
  ["Straight or rising?","On 0 to 4 compare the uniform density with ~f(x)=x/8~. For 80 readings the four unit intervals have uniform expectations 20, 20, 20, 20 or rising expectations 5, 15, 25, 35. Observations 9, 15, 25, 31 give respective statistics 14.6 and 3.657. Against 7.815 at 5% on row 3 the uniform prediction is rejected, while the rising prediction is consistent with the observed counts."]);
ask("Integrate a rising prediction","A specified density is ~x/8~ on 0 to 4. For 80 readings find the expected count in the class from 2 to 3.",
  compare,start(4,0),25,"Use the antiderivative on this support.",
  "The class probability is ~[x^2/16]_2^3=5/16~.",
  "The expectation is ~80(5/16)=25~.");
ask("Check the full probability","For the proposed density ~x/8~ from 0 to 4, find the probability from 3 to 4.",
  compare,start(4,0),"7/16","The last class extends to the top of the support.",
  "The cumulative probability at 3 is ~9/16~.",
  "The remaining mass is ~1-9/16=7/16~.");
ask("Test the rising prediction","Observed counts 9, 15, 25, 31 are compared with 5, 15, 25, 35. Find the exact chi-squared statistic.",
  compare,start(4,0),"128/35","Only the outer classes contribute.",
  "The two nonzero differences are 4 and −4.",
  "Their terms sum to ~16/5+16/35=128/35~.");
ask("Test a constant prediction","The same 80 observations give counts 9, 15, 25 and 31 in four equal intervals. Under a uniform model, find the statistic.",
  compare,start(4,1),"14.6","Use the uniform expectation in all four denominators.",
  "The common expected frequency is 20. The deviations are −11, −5, 5 and 11.",
  "The sum is ~(121+25+25+121)/20=14.6~.");
ask("Find the first rejection","A rising model predicts counts 5, 15, 25, 35. The observed row is ~5+d,15,25,35-d~. Find the smallest positive integer d making the statistic exceed 7.815.",
  compare,start(6,0),6,"Write the two changing contributions as one multiple of the square.",
  "The statistic is ~d^2(1/5+1/35)=8d^2/35~.",
  "For 5 this is about 5.714 and for 6 it is about 8.229. It increases for positive d, so 6 is the first rejection.");
ask("Read the limit of a grouped test","Two continuous densities assign the same probabilities to each interval in a fixed partition. The same counts are used with both specified models. Which statement follows?",
  compare,start(3,0),"The two chi-squared statistics are equal","Identify the model quantities used in each contribution.",
  "The expected frequencies depend only on the interval probabilities and the sample size.",
  "These frequencies are identical, so every contribution is identical. Shapes within the intervals may still differ.",
  ["The densities are identical at every point","Both laws must be uniform","The two chi-squared statistics are equal","The counts cannot be tested"]);
ask("Keep a planned comparison","A researcher tries many partitions after seeing a histogram and reports the one giving the smallest statistic as a planned 5% test. What is the issue?",
  compare,start(4,1),"The choice has used the observed discrepancies","Ask what information determined the analysis.",
  "The partition was chosen to make the quality of fit look favourable.",
  "A single preassigned 5% comparison does not account for this selection.",
  ["Every interval must be the same width","The choice has used the observed discrepancies","All tests require estimated parameters","A histogram proves the model"]);

section("Exit check · carry the area through to a decision",undefined,7,[28,29,30],
  "Start with the whole support. Derive probabilities, multiply by the sample size, check every expected count and then decide whether grouping is needed. State the result for the model actually tested.",
  ["A further sample","A density ~x/8~ on 0 to 4 predicts 5, 15, 25, 35 in four unit intervals for 80 values. Counts 10, 15, 25, 30 give ~25/5+25/35=40/7~. Every expectation is at least five. This statistic is below the row 3 cut of 7.815, so the model is not rejected at 5%."]);
ask("Exit · derive a model count","For 80 readings with proposed density ~x/8~ from 0 to 4, find the expected number in the interval from 1 to 2.",
  compare,start(8,0),15,"Subtract the cumulative probabilities.",
  "The probability is ~(2^2-1^2)/16=3/16~.",
  "The expected number is ~80(3/16)=15~.");
ask("Exit · compare the final rows","For a rising density the observed row is 13, 15, 25, 27 against the expected row 5, 15, 25, 35. Find the exact statistic.",
  compare,start(8,0),"512/35","Use the correct denominator at each end.",
  "Only two counts differ, each by eight in magnitude.",
  "The sum is ~64/5+64/35=512/35~.");
ask("Exit · test the stated shape","The specified rising density gives a statistic of 14.629 from four valid classes. The 5% upper cut for three degrees of freedom is 7.815. Which conclusion is justified?",
  compare,start(8,0),"There is evidence against the proposed rising density","Answer in terms of the proposed model only.",
  "Four final classes with no estimated parameters require row 3.",
  "The statistic exceeds 7.815. Reject the specified density at 5% without claiming any alternative must be correct.",
  ["The observations must be uniform","There is evidence against the proposed rising density","The proposed model is proved","Every increasing density is impossible"]);

export const fsChiContinuousDeck=assemble(advancedLessons.find(l=>l.id==="fsChiContinuous")!,groups,cards,{model:flat,seed:start(3,0)},{
  hook:"Two bands have equal width. Why might one of them contain more than twice as many readings as the other?",
  objective:"Build expected frequencies from areas or cumulative differences, keep open tails and conduct a grouped test of a continuous model.",
  success:"I can check the support, explain why unequal widths are allowed and use the correct reference row after pooling.",
  codes:"9231 Further Probability & Statistics · 4.3 Chi-squared tests · Continuous distributions",
  homework:"A waiting time has proposed cumulative function ~F(x)=1-2^{-x}~ for nonnegative x and zero below zero. In 160 trials the classes below 1, from 1 to below 2, from 2 to below 3 and from 3 onwards give counts 92, 36, 16 and 16. Find each expectation. Compute the statistic. Use 7.815 at 5% on row 3 and interpret your result.",
  examples,notes:[
    ["Area","The model probability of an interval is the integral of its density there."],
    ["Cumulative graph","Subtract boundary heights and use one for the limit at infinity."],
    ["Endpoints","A single exact endpoint carries zero mass in a continuous law."],
    ["Grouping","Merge adjacent classes in both rows if an expectation falls below five."],
    ["Conclusion","A grouped comparison cannot distinguish shapes with the same class probabilities."]
  ]
});
