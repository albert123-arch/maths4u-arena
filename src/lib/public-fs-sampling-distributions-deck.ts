import {advancedLessons} from "./public-advanced-lessons";
import type {FSSamplingModel} from "./public-fs-sampling-distributions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSSamplingModel>();
const raw="fsMoveReading",bias="fsBiasPairs",law="fsMeanLaw",se="fsSeCurve",tail="fsSamplingTail";
const start=(...v:number[])=>[...v,0];

section("Describe a sample and its population",undefined,10,[1,2,4],
  "A population mean ~\\mu~ and variance ~\\sigma^2~ are fixed parameters. An estimator is a rule using a random sample. Its value for one observed sample is an estimate. Write ~\\bar X~ for the random mean and ~\\bar x~ for an observed mean. For n independent observations from one population, estimate the variance by ~s^2=\\sum(x-\\bar x)^2/(n-1)~. The sample standard deviation is ~s=\\sqrt{s^2}~.",
  ["Distinguish a rule from its value","Four independent fill volumes in ml are 16, 18, 19 and 23. The mean is ~76/4=19~. The deviations are −3, −1, 0 and 4, so the sum of their squares is 26. The estimate of population variance is ~26/3~ in square ml. A second sample would usually give a different estimate of the same parameter."]);
ask("Identify the fixed quantity","Five independent readings are taken from the same stable process. Which quantity is a population parameter that stays fixed when a new random sample is drawn?",
  raw,start(3,0),"The process mean μ","Separate a characteristic of the process from results calculated using five readings.",
  "The five observations, their mean and their sample variance may change from sample to sample.",
  "The process mean ~\\mu~ describes the population from which the readings are drawn. It does not depend on the particular sample.",
  ["The third observation","The sample mean","The process mean μ","The sample variance"]);
ask("Calculate a point estimate","A random sample gives 2, 4, 6, 8 and 5 minutes. Find the sample estimate of the population mean in minutes.",
  raw,start(3,0),5,"Include the last observation even though the readings are out of order.",
  "The five readings sum to ~2+4+6+8+5=25~ minutes.",
  "The estimate is ~\\bar x=25/5=5~ minutes.");
ask("Measure the total squared deviation","The readings are 2, 4, 6, 8 and 5. Find ~\\sum(x-\\bar x)^2~.",
  raw,start(3,0),20,"Find the average before squaring any deviations.",
  "The mean is 5. The differences from the mean are −3, −1, 1, 3 and 0.",
  "The squared differences sum to ~9+1+1+9+0=20~. No divisor is needed yet.");
ask("Estimate the population variance","Five independent observations are 2, 4, 6, 8 and 5. Calculate the unbiased estimate of the population variance.",
  raw,start(3,0),5,"The sample mean has been estimated from these same five data points.",
  "The mean is 5 and the sum of the squared deviations is ~9+1+1+9+0=20~.",
  "Divide by ~5-1=4~ to get ~s^2=5~. Dividing by 5 would give 4.");
ask("Translate the readings","A sample has mean 5 and unbiased variance estimate 5. Add 2 to every reading. Give the new mean then the new variance estimate.",
  raw,start(3,1),[7,5],"Compare the new deviations with the old ones.",
  "Each value and the mean increase by 2, so the new mean is 7.",
  "The difference ~(x+2)-(\\bar x+2)~ is unchanged. The squared deviations and the variance estimate stay the same.","ordered");

section("Explain why the divisor matters",undefined,10,[6,7,9,10],
  "An estimator is unbiased when its expectation over repeated random samples equals the population quantity it estimates. One observed estimate can still be too large or too small. Once the sample mean is calculated the deviations add to zero. Only ~n-1~ deviations can vary independently of that constraint. For an independent random sample, dividing the sum of squared deviations by ~n-1~ gives an unbiased estimator of variance.",
  ["Enumerate the bias","A reading is 0 or 2 with equal probabilities. The population mean is 1 and the variance is 1. Draw two readings independently. In the ordered samples (0, 0), (0, 2), (2, 0), (2, 2) the sums of squared deviations are 0, 2, 2, 0. Dividing by 2 gives estimates averaging 0.5. Dividing by 1 gives estimates averaging 1."]);
ask("Set the comparison value","A population variable takes 0 and 6 with equal probabilities. Find its population variance.",
  bias,start(4,0),9,"Use the two population probabilities. No sample correction is involved here.",
  "The mean is 3. Both possible values have squared deviation 9.",
  "The probability-weighted average is ~0.5(9)+0.5(9)=9~.");
ask("Use one mixed pair","Two independent draws from a population with possible values 0 and 6 give the ordered sample (0, 6). Find its unbiased variance estimate.",
  bias,start(4,0),18,"An unbiased rule need not return the population variance for this particular sample.",
  "The observed mean is 3 and the squared deviations sum to ~9+9=18~.",
  "Use divisor ~2-1=1~, giving ~s^2=18~.");
ask("Average a biased rule","Draw two independent observations, each equally likely to be 0 or 6. An estimator divides the sum of squared deviations from the sample mean by 2. Find its expectation.",
  bias,start(4,1),"9/2","List all four ordered outcomes, including the two equal pairs.",
  "The estimates are 0, 9, 9 and 0 with equal probabilities.",
  "The average is ~18/4=9/2~. The population variance is 9, so this rule is biased downwards.");
ask("Check the corrected rule","Draw twice independently from a population equally likely to give 0 or 8. Find the expected value of the sample variance calculated with divisor ~n-1~.",
  bias,start(6,0),16,"For each unequal pair the deviations are −4 and 4.",
  "The corrected estimates for the four equally likely ordered pairs are 0, 32, 32 and 0.",
  "Their expectation is ~64/4=16~, the population variance.");
ask("Interpret unbiasedness","An estimator of a population variance is unbiased. Which conclusion follows from this statement alone?",
  bias,start(3,0),"Its expected value equals the population variance","The definition concerns the entire sampling distribution.",
  "An individual estimate may miss its target. Unbiasedness refers to the probability-weighted average of all possible estimates.",
  "That average equals the fixed population variance. Neither exact recovery in every sample nor minimum variation follows.",
  ["Every estimate equals the population variance","The square root is also unbiased","Its expected value equals the population variance","It always has the smallest possible variance"]);

section("Find the law of a sample mean",undefined,11,[11,12,14,15],
  "A sampling distribution lists the probabilities of the possible values of a statistic over repeated samples of the same size. For independent observations with common mean ~\\mu~ and variance ~\\sigma^2~, the sum has mean ~n\\mu~ and variance ~n\\sigma^2~. Dividing the sum by n gives ~\\mathrm E(\\bar X)=\\mu~ and ~\\operatorname{Var}(\\bar X)=\\sigma^2/n~. The variance divides by the square of the multiplier's denominator.",
  ["List all possible averages","For two independent fair trials scoring zero or one, the averages are 0, 0.5 and 1 with probabilities ~1/4,1/2,1/4~. The mean of these averages is 0.5. The variance is ~\\tfrac14(0.5)^2+\\tfrac14(0.5)^2=1/8~, half the single-trial variance."]);
ask("Count the mean values","Each of four independent inspections scores 1 for a pass and 0 otherwise, with pass probability 0.5. How many distinct sample means are possible?",
  law,start(2,0),5,"Divide each possible count of passes by four.",
  "The count can be 0, 1, 2, 3 or 4.",
  "The five different means are ~0,1/4,1/2,3/4,1~. Distinguish these from the 16 possible ordered records.");
ask("Find a mass in the sampling distribution","Four independent trials score 0 or 1 with equal probabilities. Find ~\\mathrm P(\\bar X=1/2)~.",
  law,start(2,0),"3/8","Exactly two scores must be 1.",
  "There are ~\\binom42=6~ such ordered records out of ~2^4=16~ equally likely possibilities.",
  "Thus ~\\mathrm P(\\bar X=1/2)=6/16=3/8~.");
ask("Keep the centre under repeated sampling","Each independent trial scores 1 with probability 0.25 and 0 otherwise. What is ~\\mathrm E(\\bar X)~ for a sample of eight trials?",
  law,start(6,1),"1/4","First obtain the expected count of ones.",
  "The expected count is ~8(1/4)=2~.",
  "Dividing by 8 yields ~2/8=1/4~. The centre agrees with the single-trial mean.");
ask("Scale the variance of an average","Independent trials take values 1 and 0 with probabilities ~1/4~ and ~3/4~. Find the variance of their sample mean for ~n=8~.",
  law,start(6,1),"3/128","The single-trial variance is ~p(1-p)~.",
  "For one score the variance is ~3/16~. The total of eight has variance ~8(3/16)~ by independence.",
  "Divide by ~8^2~ for the average. This gives ~3/(16\\times8)=3/128~.");
ask("Explain a change in the dot plot","The sample size increases from 2 to 8 independent fair binary trials. What happens to the variance of the sample mean?",
  law,start(6,0),"It becomes one quarter as large","Compare the two variances using the same population variance.",
  "The variance at size 2 is ~\\sigma^2/2~ and at size 8 it is ~\\sigma^2/8~.",
  "Their ratio is ~2/8=1/4~. The standard deviation halves.",
  ["It doubles","It halves","It stays fixed","It becomes one quarter as large"]);

section("Use summary data and standard errors",undefined,10,[16,17,19],
  "The standard error of a statistic is its standard deviation under repeated sampling. For a mean of independent observations use ~\\sigma/\\sqrt n~. If the population standard deviation is unknown, estimate this by ~s/\\sqrt n~. From summary data the sum of squared deviations is ~\\sum x^2-(\\sum x)^2/n~. Divide that by ~n-1~ to estimate the population variance.",
  ["Recover the error estimate","For a random sample of 9 items, ~\\sum x=90~ and ~\\sum x^2=972~. The corrected sum is ~972-90^2/9=72~. Thus ~s^2=72/8=9~ and ~s=3~. The standard error estimate for the mean is ~3/\\sqrt9=1~."]);
ask("Calculate a standard error","A population standard deviation is 6 minutes. For a random sample of 16 independent observations, find the standard error of the mean in minutes.",
  se,start(3,0),"3/2","Use the square root of the sample size in the denominator.",
  "The standard error is ~\\sigma/\\sqrt n~.",
  "Here ~6/\\sqrt{16}=6/4=3/2~ minutes.");
ask("Read a variance in the correct units","Measurements have population variance 144 in squared units. For 36 independent readings, find the variance of their mean.",
  se,start(5,1),4,"The question asks for variance, so keep squared units.",
  "The variance of the average is ~\\sigma^2/n~.",
  "It equals ~144/36=4~. The standard error would be 2 in the original units.");
ask("Set a sample size","For independent measurements with population standard deviation 6, find the least sample size giving a standard error of the mean no more than 0.8.",
  se,start(6,0),57,"Solve an inequality, then check the adjacent integers.",
  "From ~6/\\sqrt n\\le0.8~ obtain ~\\sqrt n\\ge7.5~, hence ~n\\ge56.25~.",
  "The smallest integer that meets the requirement is 57. A sample size of 56 is too small.");
ask("Recover a variance estimate from totals","For an independent random sample, ~n=6~, ~\\sum x=48~ and ~\\sum x^2=414~. Find the unbiased estimate of the population variance.",
  raw,start(6,0),6,"Subtract the correction for the sample mean before dividing.",
  "The corrected sum is ~414-48^2/6=414-384=30~.",
  "The divisor is ~6-1=5~, so ~s^2=30/5=6~.");
ask("Use a coded total","Ten independent observations are supplied as ~u=x-30~, with ~\\sum u=20~ and ~\\sum u^2=130~. Give the estimated population mean of X then the estimated standard error of the sample mean.",
  raw,start(3,1),[32,1],"A shift changes the mean and preserves the variance.",
  "The coded mean is 2, so the original estimate is ~30+2=32~. The corrected sum is ~130-20^2/10=90~.",
  "Thus ~s^2=90/9=10~. The estimated standard error is ~\\sqrt{10}/\\sqrt{10}=1~.","ordered");

section("Choose an exact or approximate normal model",undefined,12,[21,22,24,26],
  "For independent normal observations, ~\\bar X\\sim\\mathrm N(\\mu,\\sigma^2/n)~ exactly. The second parameter is the variance. For independent identically distributed observations with finite positive variance, the central limit theorem (CLT) gives an approximate normal law for a sufficiently large sample mean. Skewness and rare extremes affect how large is adequate. Write ~\\Phi(z)=\\mathrm P(Z\\le z)~ for a standard normal Z.",
  ["Standardise a sample mean","An independent random sample of 25 is drawn from ~\\mathrm N(80,10^2)~. The mean has standard error 2. Its chance of exceeding 83 is ~1-\\Phi((83-80)/2)=1-\\Phi(1.5)\\approx0.0668~. The model is exact because the population is normal."]);
ask("Specify an exact sampling law","Sixteen independent values come from ~\\mathrm N(50,144)~, where the second parameter is the variance. Which is the law of their mean?",
  tail,start(4,0),"Normal with mean 50 and variance 9","The mean is unchanged. Divide the variance by 16.",
  "Independence and normality give an exactly normal sample mean.",
  "Its variance is ~144/16=9~. Its standard error is 3, which is not the second parameter here.",
  ["Normal with mean 50 and variance 3","Normal with mean 50 and variance 9","Normal with mean 50 and variance 144","Normal with mean 800 and variance 9"]);
ask("Standardise a quality limit","The population is normal with mean 50 and standard deviation 12. For independent samples of 16, find the z-value of a sample mean of 53.",
  tail,start(6,0),1,"Scale the difference from 50 by the standard error.",
  "The standard error of the mean is ~12/4=3~.",
  "The standardised value is ~(53-50)/3=1~.");
ask("Evaluate an upper probability","Sixteen independent readings come from ~\\mathrm N(50,12^2)~. Using ~\\Phi(1)=0.841345~, find the probability that the sample mean exceeds 53 to four decimal places.",
  tail,start(6,0),"0.1587","The upper area is one minus the cumulative probability.",
  "The standard error is 3. The input z-value is ~(53-50)/3=1~.",
  "Using the supplied level, ~1-0.841345=0.158655~. The required result is 0.1587.","precision");
ask("Increase the sample size","A sample of 64 independent readings comes from ~\\mathrm N(50,12^2)~. Use ~\\Phi(2)=0.9772499~ to find the probability that its mean exceeds 53. Give four decimal places.",
  tail,start(6,1),"0.0228","The change of sample size affects the denominator in the z-value.",
  "The standard error is ~12/8=1.5~. The same cutoff now gives ~z=3/1.5=2~.",
  "The upper area is ~1-0.9772499=0.0227501~ using the supplied value. It rounds to 0.0228.","precision");
ask("Select the role of the CLT","A population of independent processing times has a skew distribution with finite positive variance. Which statement is supported by the central limit theorem for sufficiently large independent samples from this population?",
  law,start(8,1),"The sample mean is approximately normal","Distinguish the distribution of a single observation from that of a mean.",
  "The CLT concerns the standardised sum or mean of independent identically distributed observations under the given conditions.",
  "A normal approximation may therefore be used for the sample mean when n is sufficiently large. Individual observations retain their skew distribution.",
  ["The original times become normal","Every sample mean is exactly normal","The sample mean is approximately normal","The population variance becomes zero"]);
ask("Use a large-sample approximation","A non-normal population has mean 30 and standard deviation 15. An independent sample of 225 is large enough for a normal approximation. Using ~\\Phi(1.5)=0.933193~, estimate ~\\mathrm P(\\bar X\\le31.5)~ to four decimal places.",
  tail,start(7,0),"0.9332","Use the model for the average and keep the direction of the event.",
  "The standard error is ~15/\\sqrt{225}=1~. The standardised cut is ~1.5~.",
  "The approximate lower probability is ~\\Phi(1.5)\\approx0.9332~. The approximation is for this sample mean.","precision");
ask("Recognise dependence","Twenty readings are made by duplicating each of ten independent measurements exactly once. Each original value has standard deviation 6. Which standard error applies to the average of the twenty entries?",
  se,start(2,0),"6/√10","Duplicating a number adds no independent information.",
  "The mean of the twenty records is exactly the mean of the ten original independent measurements.",
  "Therefore the standard error is ~6/\\sqrt{10}~. Treating all twenty entries as independent would understate it.",
  ["6/√20","6/20","6/√10","12/√10"]);

section("Prepare a defensible estimate",undefined,7,[28,29,30],
  "State which quantity belongs to the population, which was measured in the sample and whether a standard error is known or estimated. Check independence and population shape before using a probability model. Estimating a standard deviation from a small sample introduces additional uncertainty.",
  ["Identify the missing information","A random sample of 25 has mean 40 and sample variance 16. The estimated standard error is ~4/5=0.8~. The sample summaries alone do not establish normality or a known population standard deviation. A probability calculation must identify its further assumptions."]);
ask("Estimate a process centre","For 16 independent readings, the total is 320 and the sum of squares is 6640. Give the estimate of the population mean.",
  raw,start(4,0),20,"Use the total and the sample size.",
  "The observed sample mean is ~320/16~.",
  "This gives a point estimate of 20 for the process mean. The sum of squares is needed for spread.");
ask("Estimate a process variance","A sample of 16 independent readings has ~\\sum x=320~ and ~\\sum x^2=6640~. Find the unbiased variance estimate.",
  raw,start(6,0),16,"The corrected sum removes the contribution of the sample mean.",
  "Compute ~6640-320^2/16=6640-6400=240~.",
  "Divide by 15 to obtain ~s^2=16~.");
ask("Report the uncertainty of the mean","A sample of 16 independent readings has mean 20 and unbiased variance estimate 16. Find the estimated standard error of the mean.",
  se,start(3,0),1,"Separate the estimated spread of individual readings from the spread of averages.",
  "The sample standard deviation is ~\\sqrt{16}=4~.",
  "The estimated standard error is ~4/\\sqrt{16}=1~. This uses the sample estimate of population spread.");

export const fsSamplingDeck=assemble(advancedLessons.find(l=>l.id==="fsSampling")!,groups,cards,{model:raw,seed:start(3,0)},{
  hook:"A two-reading sample can give a variance estimate twice the true value. Can the rule still be unbiased across all possible samples?",
  objective:"Separate population parameters from sample estimates, calculate an unbiased variance and use the sampling distribution of a mean.",
  success:"I can justify a standard error, check the sampling assumptions and distinguish an exact normal model from a central limit approximation.",
  codes:"9231 Further Probability & Statistics · 4.2 Inference · Sampling and estimation foundations",
  homework:"A sample of 25 independent rod lengths has total 1000 and sum of squares 40216. Estimate the population mean and variance. Find the estimated standard error. For a separate normal population with known standard deviation 3, determine the sample size needed to halve the standard error from its size-25 value.",
  examples,notes:[
    ["Parameter","A fixed population characteristic is estimated from the sample."],
    ["Bias","Judge a rule by its expectation over repeated samples."],
    ["Variance","Use the sum of squared deviations divided by n − 1."],
    ["Standard error","Take the standard deviation of the sampling distribution."],
    ["Normality","Identify which assumptions make the normal law exact or approximate."]
  ]
});
