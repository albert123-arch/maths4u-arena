import {advancedLessons} from "./public-advanced-lessons";
import type {FSChiNormalModel} from "./public-fs-normal-goodness-of-fit-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSChiNormalModel>();
const limits="fsTrueBoundaries",tail="fsNormalOpen",known="fsKnownNormal",fit="fsFitBoth",ends="fsSymmetricEnds";
const start=(...v:number[])=>[...v,0];

section("Decide what the measurements mean",undefined,10,[1,2,4],
  "For ~X\\sim\\mathrm{N}(\\mu,\\sigma^2)~ convert each true class limit x to ~z=(x-\\mu)/\\sigma~. Write ~\\Phi(z)=P(Z\\le z)~ for the standard normal cumulative probability. The expected frequency between limits a and b is ~N[\\Phi(z_b)-\\Phi(z_a)]~. Exact boundaries stay where stated. A rounded reading stands for an interval of possible true values.",
  ["Two integer readings","For 200 independent measurements with mean 100 and standard deviation 2, exact values from 98 to below 100 have standardised limits −1 and 0. The expectation is ~200[\\Phi(0)-\\Phi(-1)]\\approx68.269~. If the readings are rounded to the nearest unit, reports of 98 or 99 instead cover 97.5 to 99.5. Their expected count is ~200[\\Phi(-0.25)-\\Phi(-1.25)]\\approx59.129~."]);
ask("Convert the true limits","A normal measurement has mean 100 and variance 4. For exact values from 98 to below 100, give the lower and upper standardised limits in order.",
  limits,start(4,0),[-1,0],"Use the square root of the variance.",
  "The standard deviation is 2. The lower limit becomes ~(98-100)/2=-1~.",
  "The upper limit is ~(100-100)/2=0~. Exact endpoints need no shift.","ordered");
ask("Recover the measurement interval","A length is rounded to the nearest whole millimetre. A class contains the reported lengths 98 mm and 99 mm. Give its true lower and upper limits in millimetres, in that order.",
  limits,start(4,1),["97.5","99.5"],"Each displayed integer covers half a unit on either side.",
  "The first possible value for a reading of 98 is 97.5 mm.",
  "The boundary between reported 99 and 100 is 99.5 mm. A continuous law gives ties probability zero.","ordered");
ask("Standardise rounded limits","Under a normal model with mean 100 and standard deviation 2, find the z-values of 97.5 and 99.5 in that order.",
  limits,start(4,1),["-1.25","-0.25"],"Subtract 100 before dividing.",
  "For the first boundary the displacement is −2.5, giving ~-2.5/2=-1.25~.",
  "The other displacement is −0.5, giving ~-0.5/2=-0.25~.","ordered");
ask("Predict a rounded class","There are 200 observations in all. The class limits give cumulative probabilities 0.105650 and 0.401294. Using these values, find the expected class count to three decimal places.",
  limits,start(4,1),"59.129","Subtract the lower cumulative probability.",
  "The interval probability is ~0.401294-0.105650=0.295644~.",
  "The expected count is ~200(0.295644)=59.1288~, giving 59.129.","precision");
ask("Read a decimal instrument","A digital instrument rounds to the nearest 0.1. A class lists all displayed values from 20.0 through 20.4 inclusive. What are its true boundaries, in order?",
  limits,start(6,1),["19.95","20.45"],"Use half the reporting unit.",
  "The lower reporting threshold is ~20.0-0.05=19.95~.",
  "The upper threshold is ~20.4+0.05=20.45~. The width is 0.50.","ordered");

section("Keep the whole normal curve",undefined,10,[6,7,9,10],
  "The normal density has no finite endpoints. For an open lower class use the cumulative probability at its upper boundary. For an open upper class subtract the cumulative probability at its lower boundary from one. Symmetry gives ~1-\\Phi(z)=\\Phi(-z)~. Never end the model at the largest observation.",
  ["A possible grouping problem","A proposed normal law has mean 40 and standard deviation 4. For 200 observations the expected number from 44 upwards is ~200[1-\\Phi(1)]\\approx31.731~. At 48 the standardised value is 2 and the expectation falls to about 4.550. A separate upper class starting there needs to be joined to the adjacent class."]);
ask("Recognise an upper boundary","Under ~\\mathrm{N}(40,16)~ an upper class begins at 44. Find the corresponding standard normal boundary.",
  tail,start(2,0),1,"In this notation 16 is the variance.",
  "The distance above the mean is four and the standard deviation is four.",
  "The standardised cut is ~4/4=1~.");
ask("Reflect the upper class","A normal model has mean 40 and standard deviation 4. The upper class contains values from 48 upwards. Find the upper endpoint of the equally probable lower tail.",
  tail,start(6,1),32,"Reflect the cut about the mean.",
  "The upper cut is eight above the mean.",
  "The matching lower cut is eight below 40, giving 32.");
ask("Use a complement","A standardised upper class starts at 2. Using ~\\Phi(2)=0.97725~, calculate its expected count for 200 independent observations.",
  tail,start(6,0),"4.55","The cumulative probability includes everything below the cut.",
  "The upper-tail probability is ~1-0.97725=0.02275~.",
  "Multiplication by 200 gives 4.55. Do not round this up to five for the frequency condition.");
ask("Find the minimum sample size","For a tail with model probability 0.02275, find the smallest integer sample size for which its expectation reaches five.",
  tail,start(6,0),220,"Solve an inequality and round the sample size upwards.",
  "Require ~N\\ge5/0.02275=219.7802\\ldots~.",
  "With 219 the expectation is below five, while 220 gives 5.005. The minimum is 220.");
ask("Account for an empty lower tail","No observations in a sample of 200 fall below 32. Under the proposed normal model the probability below 32 is 0.02275. What should be done before computing the test?",
  tail,start(6,1),"Combine this class with its neighbour in both rows","An empty class can have a positive expected count.",
  "Its expectation is 4.55. The normal model still assigns positive mass there.",
  "Merge with the adjacent interval and check the new expected frequency. Keep the original sample total.",
  ["Remove that part of the curve","Combine this class with its neighbour in both rows","Set its expected count to zero","Change the variance until a count appears"]);

section("Test a stated normal law",undefined,11,[11,12,14,15],
  "For a fully specified normal model the mean and variance are both supplied in advance. Form class probabilities using the supplied parameters and keep full precision through the statistic. If every final expected count reaches five, use ~k-1~ degrees of freedom for k groups.",
  ["Calibration readings","Test a specified normal law with mean 70 and standard deviation 5 against a different distribution. For 100 values the boundaries 65, 70 and 75 give approximate expected counts 15.866, 34.134, 34.134 and 15.866. The observed row is 22, 28, 28, 22. With unrounded expectations the statistic is about 6.949. Compare with 7.815 on row 3. At 5% the readings provide insufficient evidence against the specified law."]);
ask("Find the right intervals","The model is ~\\mathrm{N}(70,25)~ with exact boundaries 65, 70 and 75. Enter all three standardised boundaries from left to right.",
  known,start(5,0),[-1,0,1],"Use the common standard deviation.",
  "The displacements are −5, 0 and 5, with standard deviation ~\\sqrt{25}=5~.",
  "Division gives −1, 0 and 1. These define four classes including the tails.","ordered");
ask("Predict one middle class","In 100 observations under the stated model, one class has standardised limits 0 and 1. Using ~\\Phi(1)=0.841345~, find the expected count without further rounding.",
  known,start(5,0),"34.1345","The cumulative probability at the mean is one half.",
  "The area is ~0.841345-0.5=0.341345~.",
  "The expected frequency is ~100(0.341345)=34.1345~.");
ask("Exploit symmetry","The two outer classes each have contribution 2.3719. The inner two classes each contribute 1.1025. Using the supplied values, find the statistic.",
  known,start(5,0),"6.9488","Count both members of each pair.",
  "One side contributes ~2.3719+1.1025=3.4744~.",
  "Twice this sum gives 6.9488.");
ask("Report a specified-model result","A normal law specified in advance is tested using four valid classes. The statistic is 6.949. The upper 5% values are 5.991 on row 2 and 7.815 on row 3. Which statement follows?",
  known,start(5,0),"Do not reject the specified law on row 3","No parameters have been fitted.",
  "Four classes give ~4-1=3~ degrees of freedom.",
  "The statistic is below 7.815. The sample does not establish a departure at 5%.",
  ["Reject using row 2","Do not reject the specified law on row 3","The mean is certainly 70","Use four degrees of freedom"]);
ask("Change only the mean assumption","Another analysis uses the same four groups and statistic 6.949. The standard deviation was given but the mean 70 was estimated from these readings. The 5% cut on row 2 is 5.991. What is the conclusion?",
  known,start(5,1),"Reject the normal model with this specified spread","One sample estimate changes the reference row.",
  "The fitted mean gives ~4-1-1=2~ degrees of freedom.",
  "Since ~6.949>5.991~, the data challenge the normal family with the proposed standard deviation at 5%.",
  ["Use row 3 because the mean is still 70","Estimate the standard deviation as well","Reject the normal model with this specified spread","Do not reject because the expected counts are unchanged"]);

section("Fit the location and the spread",undefined,10,[16,17,19],
  "When the hypothesis leaves both normal parameters unknown, use the exact sample summaries if available. Here use the unbiased variance estimate ~s^2=(\\sum x^2-N\\bar x^2)/(N-1)~. Take its square root to standardise. In k final groups the test then uses ~k-3~ degrees of freedom. Follow any stated estimation method.",
  ["Five classes from raw summaries","There are 101 observations with sum 5050 and sum of squares 254100. The mean is 50 and the sum of squared deviations is 1600, giving ~s^2=16~. Standardise boundaries 44, 48, 52 and 56 to get −1.5, −0.5, 0.5 and 1.5. Fitted expectations are approximately 6.748, 24.415, 38.675, 24.415, 6.748. Observed counts 11, 20, 39, 20, 11 give a statistic of about 6.959. Using row 2, this exceeds 5.991. Reject the fitted normal family at 5%."]);
ask("Estimate the centre","For 101 measurements the sum is 5050. Find the fitted normal mean.",
  fit,start(4,0),50,"Use the exact total in preference to group midpoints.",
  "The fitted centre is the sample mean.",
  "Compute ~5050/101=50~.");
ask("Find an unbiased variance estimate","For 101 readings with mean 50 and sum of squares 254100, find the unbiased estimate of the population variance.",
  fit,start(4,0),16,"Remove the contribution of the sample mean.",
  "The sum of squared deviations is ~254100-101(50^2)=1600~.",
  "Divide by ~101-1=100~ to obtain ~s^2=16~.");
ask("Standardise with a fitted spread","With fitted mean 50 and variance 16, find the standardised boundary for the exact value 44.",
  fit,start(4,0),"-1.5","Use the standard deviation in the denominator.",
  "The fitted standard deviation is four.",
  "The standardised value is ~(44-50)/4=-1.5~.");
ask("Distinguish two fitted tests","For five valid groups give the degrees of freedom first with both mean and variance fitted, then with only the mean fitted.",
  fit,start(4,1),[2,3],"Start with the same five final groups.",
  "The fixed overall total leaves four. Fitting both parameters leaves ~4-2=2~.",
  "Fitting just the mean leaves ~4-1=3~.","ordered");
ask("Check an unavailable mean","Only a frequency table with open classes at both ends is available. What prevents exact recovery of the original mean by assigning midpoints?",
  fit,start(2,0),"The actual values inside those classes are unknown","The first and last intervals are unbounded.",
  "An open class has no finite midpoint determined by its endpoints.",
  "Even within a bounded class the original values need not equal its midpoint. Use exact summaries if supplied.",
  ["The actual values inside those classes are unknown","The middle class has no frequency","A normal law has no mean","The endpoints fix each observation exactly"]);

section("Join both tails of a normal sample",undefined,12,[21,22,24,26],
  "A count of zero in each extreme interval does not remove the tails from the normal law. Include their model probabilities, merge each small expected tail into its nearest class and recalculate. A wider first or last interval still includes every possible value on that side.",
  ["A short observed range","For 120 observations test a specified normal model with mean 20 and standard deviation 3. Boundaries 14, 17, 20, 23, 26 give observed counts 0, 23, 37, 37, 23, 0. The two outer expectations are about 2.73. Merge each end pair to obtain expected counts about 19.039, 40.961, 40.961, 19.039. The statistic is about 2.415 on row 3. This is below 7.815, giving insufficient evidence against the model at 5%."]);
ask("Locate the outer cuts","Under a normal law with mean 20 and variance 9, find the standardised limits for 14 and 26 in increasing order.",
  ends,start(4,0),[-2,2],"Measure distances in standard deviations.",
  "The displacements are −6 and 6. The standard deviation is three.",
  "The two limits become −2 and 2.","ordered");
ask("Count both missing tails","For 120 readings, each omitted extreme region has probability 0.02275. Find the total expected count in these two regions before they are added to their respective neighbours.",
  ends,start(4,0),"5.46","Multiply the combined probability by 120.",
  "The total tail probability is ~2(0.02275)=0.0455~.",
  "The expectation is ~120(0.0455)=5.46~. The two tails go to different adjacent classes.");
ask("Form the new first group","For 120 values with proposed mean 20 and standard deviation 3, combine the first two intervals to form the class below 17. Use ~\\Phi(-1)=0.158655~ and find the expected count without further rounding.",
  ends,start(4,1),"19.0386","Find the z-value at the new end of the class.",
  "The standardised boundary is ~(17-20)/3=-1~.",
  "The entire lower tail has expected frequency ~120(0.158655)=19.0386~.");
ask("Check the final reference row","In a test of a fully specified normal distribution, six original groups become four when each outer pair is joined. Which degrees of freedom apply?",
  ends,start(4,1),3,"Count surviving groups and fitted quantities separately.",
  "There are four final groups and zero fitted parameters.",
  "The correct row is ~4-1=3~.");
ask("Explain a wrong normalisation","A researcher divides all probabilities between the observed minimum and maximum by their sum to force them to total one. Why is that wrong for testing the original unbounded normal law?",
  ends,start(4,0),"It changes the model by conditioning on a restricted range","Consider the part of the model outside the observed extremes.",
  "The original law assigns positive probability beyond the observed range.",
  "Rescaling only the inside classes tests a different distribution. Keep the tails and combine as needed.",
  ["It leaves the original distribution unchanged","A normal law cannot be grouped","It changes the model by conditioning on a restricted range","The expected frequencies must all be equal"]);
ask("Check a different fitted problem","Six final groups remain after all combinations. Both normal parameters were obtained from the same sample. How many degrees of freedom remain?",
  fit,start(6,0),3,"Allocate one constraint to the total and two to estimation.",
  "Start with six final groups, leaving five after fixing the sample total.",
  "Subtract two further degrees of freedom to obtain three.");
ask("Identify the critical step","An analysis estimates a normal variance of 9 and then divides every displacement by 9. Which action corrects the calculation?",
  ends,start(2,1),"Divide by 3 and recalculate the expected frequencies","Check the units of the denominator.",
  "Standardisation divides by the standard deviation, here ~\\sqrt9=3~.",
  "The corrected limits change the probabilities. Rebuild expectations and recheck the grouping before testing.",
  ["Keep 9 and alter only the row","Divide by 3 and recalculate the expected frequencies","Multiply each displacement by 3","Change the observed frequencies"]);

section("Exit check · decide with the final classes",undefined,7,[28,29,30],
  "Record the measurement convention and parameter sources. Draw both open ends of the model, state all final classes and compare the resulting statistic with the correct upper critical value. Explain what was tested.",
  ["One estimated mean","A model has known variance 16 and a mean estimated as 50. For five groups with statistic 6.959 there are ~5-1-1=3~ degrees of freedom. The 5% critical value is 7.815, so the model with this known variance is not rejected. Estimating both parameters would ask a different question."]);
ask("Exit · rebuild the count table","At boundaries 14, 17, 20, 23 and 26 the observed row is 0, 27, 33, 33, 27, 0. Merge each extreme class with its neighbour. Give the new frequencies from left to right.",
  ends,start(8,1),[27,33,33,27],"Keep the two central classes unchanged.",
  "The leftmost group contains ~0+27=27~ observations. The rightmost contains ~27+0=27~.",
  "The complete row is 27, 33, 33, 27 with total 120.","ordered");
ask("Exit · exploit mirrored contributions","For four final normal classes the two outer contributions are each 3.3292 and the inner contributions are each 1.5474. Add these given contributions without further rounding.",
  ends,start(8,1),"9.7532","Include both halves of the table.",
  "The first two terms sum to ~3.3292+1.5474=4.8766~.",
  "Symmetry gives ~2(4.8766)=9.7532~.");
ask("Exit · give a decision","After both tail mergers a specified normal model gives statistic 9.753 on three degrees of freedom. The upper 5% cut is 7.815. Which conclusion is supported?",
  ends,start(8,1),"Reject this specified normal law at 5%","Keep the conclusion tied to the stated parameters.",
  "The statistic exceeds the upper critical value.",
  "There is evidence against this specified law. The test does not rule out every normal distribution.",
  ["Every normal law is impossible","Keep the model because both tails are empty","Reject this specified normal law at 5%","The true variance must be larger"]);

export const fsChiNormalDeck=assemble(advancedLessons.find(l=>l.id==="fsChiNormal")!,groups,cards,{model:limits,seed:start(4,0)},{
  hook:"A measurement recorded as 99 could have been 99.4. Which values belong in the interval when a device rounds to the nearest unit?",
  objective:"Test normal models with exact or rounded readings, account for every estimated parameter and retain the full probability in both tails.",
  success:"I can justify the true class boundaries and explain why identical expected counts can lead to different reference rows.",
  codes:"9231 Further Probability & Statistics · 4.3 Chi-squared tests · Normal models",
  homework:"A normal model specifies mean 30 and standard deviation 2. Rounded readings to the nearest unit have groups up to 27, 28–29, 30–31 and 32 or above with counts 14, 32, 36, 18. Write the three true boundaries. Compute expected counts using a normal calculator. Use the 5% value 7.815 on row 3 to test the model.",
  examples,notes:[
    ["Boundaries","Shift reported endpoints by half the rounding unit only for rounded measurements."],
    ["Spread","Divide a displacement by the standard deviation."],
    ["Open ends","Keep cumulative probabilities zero and one at the infinite limits."],
    ["Parameters","Use the stated values and count only parameters fitted to this sample."],
    ["Final row","Subtract one for the total and one per estimate after all grouping."]
  ]
});
