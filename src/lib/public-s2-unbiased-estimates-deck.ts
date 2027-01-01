import {advancedLessons} from "./public-advanced-lessons";
import type {S2UnbiasedModel} from "./public-s2-unbiased-estimates-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2UnbiasedModel>();
const a="s2UnbiasedMove",b="s2UnbiasedSquares",c="s2UnbiasedCards",d="s2UnbiasedCoding",e="s2UnbiasedAll";
const start=(...v:number[])=>[...v,0];

section("Estimate a population mean",undefined,10,[1,2,4],
  "A parameter is fixed but usually unknown. An estimator is a rule applied to a random sample. The result from one sample is an estimate. A rule is unbiased if its expected value equals the parameter. For independent observations from the same population, ~E(\\bar X)=\\mu~, so the observed average estimates the population mean without bias.",
  ["A sample from a kiln","Five tiles measure 3, 5, 7, 9 and 11 mm thick. The estimate of the mean thickness is ~35/5=7~ mm. The deviations −4, −2, 0, 2 and 4 sum to zero. A different random sample might give a different estimate."]);
ask("Estimate from readings","A random sample of five daily costs is 3, 5, 7, 9 and 0 dollars. Find the unbiased estimate of the population mean in dollars.",
  a,start(0,0,0),"24/5","The zero is an observed value.",
  "The total is 24 dollars. All five days count in the sample size.",
  "The estimate is ~24/5~ dollars.");
ask("One extra reading","Four readings have mean 6. A fifth reading is 10. Find the new estimate of the population mean.",
  a,start(10,0,0),"34/5","Recover the original sum before adding 10.",
  "The first four readings total ~4(6)=24~. The new total is 34.",
  "The new mean is ~34/5~.");
ask("Correct a constant offset","A sample mean of 17 was calculated from a scale that adds 5 to each true reading. Find the mean after correction.",
  a,start(12,1,0),12,"A constant offset moves the sample mean by the same amount.",
  "With n observations the recorded total exceeds the true total by ~5n~.",
  "Dividing by n shows the correction is 5. The corrected mean is ~17-5=12~.");
ask("Replace one item","A random sample of eight items has recorded mean 12. A recorded value of 11 should be 19. Find the corrected mean.",
  a,start(11,0,1),13,"Adjust the total by the change in one item.",
  "The recorded total is 96. The correction adds ~19-11=8~.",
  "The corrected mean is ~104/8=13~.");
ask("Meaning of unbiased","What does it mean to say that the sample mean is an unbiased estimator of the population mean?",
  a,start(16,1,1),"Its expectation equals the population mean","Consider the complete distribution of sample means.",
  "Random samples may produce means above or below the population mean.",
  "The probability-weighted average of possible sample means equals the population mean. This is the unbiasedness property.",["Every sample has the same mean","Its expectation equals the population mean","It is always the middle observation"]);

section("Estimate a population variance",undefined,10,[6,7,9,10],
  "For at least two independent observations from the same population, calculate ~S_{xx}=\\sum(x-\\bar x)^2~. An unbiased estimate of the population variance is ~s^2=S_{xx}/(n-1)~. The deviations already sum to zero. Once the first ~n-1~ deviations are fixed, so is the last one.",
  ["Spread of three lengths","The sample 4, 6, 8 cm has mean 6 cm. Its squared deviations are 4, 0, 4, giving ~S_{xx}=8~ square centimetres. Divide by ~3-1=2~ to estimate the population variance as 4 square centimetres. Dividing by 3 would give a different result."]);
ask("Form the deviations","A sample contains 2, 4, 6, 8 and 0. Calculate the sum of the squared deviations from its mean.",
  b,start(0,0,0),40,"Find the average before squaring any differences.",
  "The mean is 4. The deviations are −2, 0, 2, 4 and −4.",
  "Their squares sum to ~4+0+4+16+16=40~.");
ask("Estimate variance from raw data","Use 2, 4, 6, 8 and 10 to obtain an unbiased estimate of the population variance.",
  b,start(10,0,0),10,"Divide the squared deviations by four.",
  "The mean is 6. The sum of squared deviations is ~16+4+0+4+16=40~.",
  "The unbiased estimate is ~40/(5-1)=10~.");
ask("A different divisor","For five observations with corrected sum of squares 40, what value is obtained by using the divisor n instead?",
  b,start(10,0,1),8,"Use the requested rule even though it is biased.",
  "The sample size is 5, so the alternative divisor is 5.",
  "It gives ~40/5=8~, smaller than the unbiased estimate 10.");
ask("Rescale the data","Each observation in a random sample is doubled. The original unbiased estimate of the variance was 10. Find the new variance estimate.",
  b,start(10,1,0),40,"Consider the deviations about the new mean.",
  "Both each value and the mean double, so each squared deviation is multiplied by 4.",
  "The divisor stays fixed. The estimate becomes ~4(10)=40~.");
ask("Smallest useful sample","Why can a single observation not give the usual unbiased estimate of population variance?",
  b,start(7,0,0),"The divisor n minus one would be zero","Inspect the divisor in the estimator.",
  "The sole observation equals its own mean, so the corrected sum is zero.",
  "With ~n=1~ the divisor is also zero. The formula is undefined.",["An observation cannot be squared","A single value has no mean","The divisor n minus one would be zero"]);

section("Match summary cards",undefined,11,[11,12,14,15],
  "The identity ~S_{xx}=\\sum x^2-(\\sum x)^2/n~ allows calculation from n, the sum and the sum of squares. Square the total only in the correction term. Keep unrounded values until the end. A negative corrected sum indicates an error or inconsistent summaries.",
  ["Mean and variance from three numbers","For ~n=5~, ~\\sum x=20~ and ~\\sum x^2=94~, the estimated mean is 4. The corrected sum is ~94-400/5=14~. The unbiased estimate of the variance is ~14/4=3.5~. Check the match against the sample 1, 4, 5, 6, 4."]);
ask("Identify the total","Five readings are 1, 4, 5, 6 and 0. Give their sum and their sum of squares in that order.",
  c,start(0,0,0),[16,78],"Square each reading for the second total.",
  "Addition gives ~1+4+5+6+0=16~.",
  "The sum of squares is ~1+16+25+36+0=78~, different from ~16^2~.","ordered");
ask("Which card fits?","A summary card gives ~n=5~, ~\\sum x=20~, ~\\sum x^2=94~. Which card gives the mean and the unbiased variance estimate in that order?",
  c,start(4,0,0),"4 and 3.5","Correct the sum of squares, then check the divisor.",
  "The mean is 4. The corrected sum is ~94-20^2/5=14~.",
  "Divide 14 by 4 to get 3.5. The value 2.8 would come from dividing by 5.",["4 and 3.5","4 and 2.8","5 and 14"]);
ask("Six values","A random sample has ~n=6~, ~\\sum x=30~ and ~\\sum x^2=176~. Find the unbiased estimate of population variance.",
  c,start(7,1,0),"26/5","Use the correction term ~30^2/6~.",
  "The corrected sum is ~176-150=26~.",
  "Divide by ~6-1=5~ to obtain ~26/5~.");
ask("Recover the sum of squares","A sample of six has mean 5 and unbiased variance estimate 8. Find ~\\sum x^2~.",
  c,start(8,1,1),190,"Reverse the calculation using ~S_{xx}=(n-1)s^2~.",
  "The corrected sum is ~5(8)=40~. The original total is ~6(5)=30~.",
  "Add back the correction to get ~40+30^2/6=190~.");
ask("Can these summaries be right?","A student reports ~n=5~, ~\\sum x=25~ and ~\\sum x^2=120~ as exact values. Calculate the implied corrected sum of squares to expose the error.",
  c,start(14,0,1),-5,"The corrected sum cannot be negative for genuine data.",
  "Substitution gives ~120-25^2/5=120-125~.",
  "The result is −5. This is impossible for a sum of squares, so the stated figures are inconsistent.");

section("Decode shifted observations",undefined,10,[16,17,19],
  "Small coded numbers can make summaries easier to handle. If ~x=a+by~, then ~\\bar x=a+b\\bar y~ and ~s_x^2=b^2s_y^2~. Adding a constant leaves deviations unchanged. Multiplying by a scale factor multiplies each squared deviation by its square.",
  ["Centre near a nominal length","Let ~y=x-100~. For six observations ~\\sum y=12~ and ~\\sum y^2=44~. Then ~\\bar y=2~ and ~s_y^2=(44-144/6)/5=4~. The original mean estimate is 102 and the variance estimate remains 4."]);
ask("Decode a mean","The code is ~y=x-20~. For five observations ~\\sum y=-10~. Calculate the sample mean of x.",
  d,start(0,0,0),18,"Find the mean code before adding 20.",
  "The code mean is ~-10/5=-2~.",
  "Since ~x=20+y~, the original mean is ~20-2=18~.");
ask("Two changes of units","For ~x=20+3y~, the sample mean of y is 2 and its unbiased variance estimate is 4. Give the corresponding mean and variance estimates for x.",
  d,start(10,1,0),[26,36],"Treat the centre and the spread separately.",
  "The original mean is ~20+3(2)=26~.",
  "The variance estimate is ~3^2(4)=36~. The added 20 affects only the mean.","ordered");
ask("A shift only","Deviations ~y=x-100~ from a target are −3, −1, 0, 2 and 0. Find the unbiased variance estimate for x.",
  d,start(8,0,1),"33/10","Work entirely in the coded scale.",
  "Here ~\\sum y=-2~ and ~\\sum y^2=14~, so the corrected sum is ~14-4/5=66/5~.",
  "Divide by 4 to obtain ~33/10~. A shift does not change variance.");
ask("Summaries after coding","Eight values have codes ~y=(x-100)/3~ with ~\\sum y=16~ and ~\\sum y^2=60~. Find the unbiased estimate of the variance of x.",
  d,start(12,1,1),36,"Decode the variance by multiplying by nine.",
  "The coded estimate is ~(60-16^2/8)/7=4~.",
  "Using ~x=100+3y~ gives ~s_x^2=9(4)=36~.");
ask("A negative multiplier","A scale uses ~x=20-2y~. If the unbiased estimate of variance for y is 7, find the variance estimate for x.",
  d,start(16,1,0),28,"Square the multiplier including its sign.",
  "Deviations of x are −2 times the deviations of y.",
  "The squared factor is 4, so the new estimate is ~4(7)=28~.");

section("Compare rules across samples",undefined,12,[21,22,24,26],
  "To investigate bias, list possible samples with their probabilities, apply the rule to each and average the results with those weights. Dividing the corrected sum by n tends to underestimate the population variance. Dividing by ~n-1~ corrects this on average. Taking the square root gives an estimate of the SD, which need not be unbiased.",
  ["Four equally likely pairs","A reading is 0 or 4 with equal chances. Its variance is 4. Two independent readings give (0,0), (0,4), (4,0), (4,4). Their corrected sums are 0, 8, 8, 0. The divisor 1 gives estimates averaging 4. The divisor 2 gives estimates averaging only 2."]);
ask("A constant sample","Four independent observations happen to be 0, 0, 0 and 0. What unbiased variance estimate does this sample give?",
  e,start(0,0,0),0,"A sample can show no variation even when the population varies.",
  "The mean is zero and every deviation is zero.",
  "The estimate is ~0/3=0~. This result alone cannot establish that the population variance is zero.");
ask("A balanced sample","The sample is 4, 4, 0, 0. Calculate the unbiased estimate of population variance.",
  e,start(3,0,0),"16/3","There are four deviations of equal magnitude.",
  "The mean is 2, so all four squared deviations are 4.",
  "The corrected sum is 16. The unbiased estimate is ~16/3~.");
ask("Compare the divisor","For a sample of four, the variance calculated with divisor 4 is 4. Find the estimate obtained using divisor 3.",
  e,start(3,0,1),"16/3","Reconstruct the same numerator.",
  "The corrected sum of squares is ~4(4)=16~.",
  "Dividing by 3 gives ~16/3~.");
ask("A different population","Each observation is 0 or 6 with equal probability. What is the expected value of the unbiased variance estimator for a sample of four independent observations?",
  e,start(7,1,0),9,"Find the true variance first.",
  "The population mean is 3 and both squared deviations are 9.",
  "The population variance is 9, so the unbiased estimator has expectation 9.");
ask("Long-run average","For samples of four, the rule dividing by 3 has expectation 9. What is the expectation if the same numerator is divided by 4?",
  e,start(11,1,1),"27/4","Relate the two estimates for every sample.",
  "The estimate with divisor 4 is ~3/4~ of the estimate with divisor 3.",
  "Its expectation is ~9(3/4)=27/4~, below 9.");
ask("Size of the bias","An estimator has expectation 3 for a population variance of 4. Find its bias, defined as expectation minus the target.",
  e,start(13,0,1),-1,"Keep the order of subtraction.",
  "The bias is ~3-4~.",
  "This equals −1. The negative sign indicates systematic underestimation.");
ask("A square root","An unbiased variance estimator takes 0 and 8 with equal probability. Compare the expectation of its square root with the true SD.",
  e,start(15,0,0),"The expectation is smaller","Average the two square roots separately.",
  "The variance is the expectation ~4~, so the true SD is 2. The mean of the square roots is ~\\sqrt8/2=\\sqrt2~.",
  "Since ~\\sqrt2<2~, the square root of this unbiased variance estimator underestimates SD on average.",["The expectation is larger","The expectation is smaller","They must be equal"]);

section("Exit check",undefined,7,[28,29,30],
  "Identify the parameter being estimated. Use the ordinary sample average for a mean. For variance remove the squared-mean contribution before dividing by one less than the sample size. If the observations were coded, return to the original units.",
  ["A summary of weights","Ten weights sum to 60 g and their squares sum to 396 square grams. The mean estimate is 6 g. The corrected sum is ~396-360=36~ and the unbiased variance estimate is ~36/9=4~ square grams."]);
ask("Exit · mean","A random sample of six observations has total 81. Calculate the unbiased estimate of the population mean.",
  a,start(4,0,0),"27/2","Use all six observations in the divisor.",
  "The sample mean is ~81/6~.",
  "Simplifying gives ~27/2~.");
ask("Exit · estimate from totals","For ~n=8~, ~\\sum x=40~ and ~\\sum x^2=235~, calculate the unbiased variance estimate.",
  c,start(10,1,0),5,"Use the corrected sum of squares.",
  "Subtract ~40^2/8=200~ from 235, leaving 35.",
  "The estimate is ~35/7=5~.");
ask("Exit · reverse a scale","A code is defined by ~y=(x-50)/5~. The unbiased variance estimate for y is 2. Find it for x.",
  d,start(11,1,1),50,"Invert the coding equation.",
  "From ~x=50+5y~, the factor on deviations is 5.",
  "The original variance estimate is ~5^2(2)=50~.");

export const s2UnbiasedDeck=assemble(advancedLessons.find(l=>l.id==="s2Unbiased")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Why does dividing a sum of squares by one less than the sample size give a fair estimate on average?",
  objective:"Obtain unbiased estimates of a population mean and variance from raw, summarised or coded data.",
  success:"I can explain the effect of the divisor, check a summary card and decode the estimate in the correct units.",
  codes:"9709 Probability & Statistics 2 · 6.4 · Sampling and estimation",
  homework:"Six observations use the coding ~y=(x-40)/2~. Their codes are −2, −1, 0, 1, 2 and 3. Find the estimated mean of x. Find the unbiased variance estimate from the code totals. Check it using the six original observations.",
  examples,notes:[
    ["Mean","~\\bar x=\\sum x/n~."],
    ["Correction","~S_{xx}=\\sum x^2-(\\sum x)^2/n~."],
    ["Variance","Use ~s^2=S_{xx}/(n-1)~ for an unbiased estimate."],
    ["Coding","For ~x=a+by~, multiply the coded variance by ~b^2~."],
    ["Unbiased","The expectation of the estimator equals the population parameter."]
  ]
});
