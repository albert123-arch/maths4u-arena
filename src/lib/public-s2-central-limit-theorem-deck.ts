import {advancedLessons} from "./public-advanced-lessons";
import type {S2CentralLimitModel} from "./public-s2-central-limit-theorem-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2CentralLimitModel>();
const a="s2CentralLimitShape",b="s2CentralLimitZoom",c="s2CentralLimitMean",d="s2CentralLimitSum",e="s2CentralLimitSupport";
const start=(...v:number[])=>[...v,0];

section("Watch the distribution of averages",undefined,10,[1,2,4],
  "Take independent observations from the same population with finite mean ~\\mu~ and finite positive variance ~\\sigma^2~. For large n, the central limit theorem (CLT) lets us model ~\\bar X~ approximately by ~\\mathrm N(\\mu,\\sigma^2/n)~. The average gets closer to a normal shape on a standardised scale. The observations themselves keep their original distribution.",
  ["Two different experiments","A waiting time has a long right tail with mean 12 and SD 6 minutes. Simulate 600 samples of 36 independent waits and record each mean. The histogram has 600 entries. Its centre should be near 12 and its SD near ~6/\\sqrt{36}=1~ minute. Increasing the sample size to 100 reduces the SD to 0.6 minute."]);
ask("What changes shape?","A factory records independent, right-skewed completion times with finite variance. What becomes approximately normal as the sample size grows?",
  a,start(0,0,0),"The distribution of the sample mean","Think about the one value recorded after each sample.",
  "The CLT concerns the distribution of averages across repeated samples.",
  "Individual times still follow the parent distribution. It is the sample mean that has an approximately normal distribution.",["Each individual completion time","The distribution of the sample mean","The list of sample sizes"]);
ask("Histograms of means","A simulation takes 600 samples of three readings each and plots one mean per sample. How many entries go into the histogram?",
  a,start(2,1,0),600,"Each group gives just one plotted value.",
  "The simulation uses ~600\\times3=1800~ readings.",
  "Averaging each group of three leaves 600 sample means.");
ask("Repetitions versus size","An experiment takes 600 samples of 16 independent readings each. How many individual readings does it use?",
  a,start(9,0,1),9600,"Count the readings in all samples.",
  "Each of the 600 groups contributes 16 readings.",
  "The total is ~600\\times16=9600~.");
ask("A sample of 36","A skewed population has mean 12 and variance 36. Give the mean and variance of the average of 36 independent observations, in order.",
  a,start(13,0,0),[12,1],"The moment rules hold before choosing a shape.",
  "The mean is 12 and the variance is ~36/36=1~.",
  "These are exact moments. The normal distribution with parameters 12 and 1 is an approximation.","ordered");
ask("The assumption that matters","A computer randomly chooses one reading from a non-normal distribution and makes 100 copies. Why is the usual CLT for independent readings unsuitable?",
  a,start(15,1,1),"All entries depend on the same draw","Write the average in terms of the one random value.",
  "If the value is X then the recorded average is ~100X/100=X~.",
  "The copies are dependent. The average has the original distribution, however many copies are made.",["The number 100 is even","Averages cannot be calculated from copies","All entries depend on the same draw"]);

section("Separate the scale and the shape",undefined,10,[6,7,9,10],
  "The exact standard error is ~\\sigma/\\sqrt n~. A plot in original units gets narrower as n increases. To compare shapes, plot the standardised mean ~Z=(\\bar X-\\mu)/(\\sigma/\\sqrt n)~. Its mean is 0 and its variance is 1. Under the CLT its shape approaches the standard normal shape.",
  ["A two-value population","A reading is 9 with probability 0.8 and 24 with probability 0.2. The mean is ~9(0.8)+24(0.2)=12~. Its variance is ~9(0.8)+144(0.2)=36~. For 100 readings the mean has SD 0.6. The means are still discrete, with a step of ~15/100=0.15~ between adjacent possible values."]);
ask("A measure of spread","A population of non-normal measurements has SD 15. Calculate the standard error of the mean for 100 independent measurements.",
  b,start(0,0,0),"3/2","Take the square root of the sample size.",
  "The mean has SD ~15/\\sqrt{100}~.",
  "This equals ~15/10=3/2~.");
ask("A standardised mean","A population has mean 12 and SD 6. Find the standard score of a sample mean of 10.5 from 36 independent observations.",
  b,start(13,1,0),"-3/2","Start with the standard error in the original units.",
  "The standard error is ~6/6=1~. The observed mean is 1.5 below the centre.",
  "The score is ~(10.5-12)/1=-3/2~.");
ask("Smallest positive change","A sample of 100 has values of 9 or 24 only. If one 9 is replaced by 24, by how much does the mean increase?",
  b,start(16,1,1),"3/20","Work with the change in the total.",
  "Replacing one reading adds ~24-9=15~ to the total.",
  "The change in the average is ~15/100=3/20~.");
ask("Recover the SD","The standard deviation of sample means based on 49 independent readings is 1.2. Calculate the population SD.",
  b,start(14,0,1),"42/5","Multiply the standard error by the square root of 49.",
  "Solve ~1.2=\\sigma/7~.",
  "Hence ~\\sigma=8.4=42/5~.");
ask("Compare two plots","The same population is used for independent samples of 25 and 100. What is the ratio of the first standard error to the second?",
  b,start(16,0,0),2,"Cancel the common population SD.",
  "The two standard errors are ~\\sigma/5~ and ~\\sigma/10~.",
  "Their ratio is 2. On a standardised scale both distributions have variance 1.");

section("Approximate a probability for the mean",undefined,11,[11,12,14,15],
  "Use the CLT when a sample is large enough and observations are independent with a common distribution of finite variance. In these exercises a size above 30 is a useful guide. Strong skew or rare extremes may require much larger samples. State that the normal probability is approximate. Let ~\\Phi~ denote the standard normal left-tail probability.",
  ["A morning queue","Independent service times have mean 12 and SD 6 minutes. For 36 customers the average is approximately ~\\mathrm N(12,1)~. The estimated probability that the average exceeds 13.5 is ~1-\\Phi(1.5)\\approx0.0668~. This calculation describes a group average, not a single wait."]);
ask("Pick a justification","A random sample of 81 independent delivery times comes from a moderately skewed population with finite variance. Which argument supports using a normal model for the average?",
  c,start(0,0,0),"The central limit theorem for a large independent sample","Identify what is known about the population shape.",
  "The distribution of a single time is skewed. The average uses a large number of independent times.",
  "The CLT supports an approximate normal model for this average.",["The central limit theorem for a large independent sample","Every delivery time must be normal","The number 81 is a square"]);
ask("Average time above 13","Service times have mean 12 and SD 6 minutes. For 36 independent times estimate ~P(\\bar X>13)~ using the CLT. Give 4 decimal places.",
  c,start(12,0,1),"0.1587","Use an upper tail with the standard error.",
  "The standard error is 1, so the standardised threshold is 1.",
  "The probability is approximately ~1-\\Phi(1)=0.1587~ to four places.","precision");
ask("A low average","Independent readings have mean 12 and SD 6. For a sample of 100 use the CLT to estimate ~P(\\bar X<11.25)~ to 4 decimal places.",
  c,start(5,1,0),"0.1056","Subtract 12 and divide by 0.6.",
  "The threshold has standard score ~-0.75/0.6=-1.25~.",
  "The estimated probability is ~\\Phi(-1.25)\\approx0.1056~.","precision");
ask("Inside the limits","A random sample of 64 observations comes from a population with mean 30 and SD 8. Estimate ~P(29<\\bar X<31.5)~ using the CLT to 4 decimal places.",
  c,start(8,1,0),"0.7745","Convert both endpoints using the same SD.",
  "The standard error is ~8/\\sqrt{64}=1~ and the scores are −1 and 1.5.",
  "The estimated area is ~\\Phi(1.5)-\\Phi(-1)\\approx0.7745~.","precision");
ask("Too far from the target","A population has mean 50 and SD 12. For 144 independent readings estimate the chance that the mean differs from 50 by more than 2, to 4 decimal places.",
  c,start(15,0,1),"0.0455","Include both tails.",
  "The standard error is 1, so the endpoints have standard scores −2 and 2.",
  "The normal approximation gives ~2[1-\\Phi(2)]\\approx0.0455~.","precision");

section("Move between a mean and a total",undefined,10,[16,17,19],
  "A sum of n observations is ~S=n\\bar X~. The CLT therefore gives ~S\\approx\\mathrm N(n\\mu,n\\sigma^2)~. Its standard deviation is ~\\sigma\\sqrt n~. A total threshold t and a mean threshold ~t/n~ give exactly the same event. Use one scale throughout.",
  ["Packing time for a shift","Each of 64 independent packing times has mean 5 and SD 2 minutes. The total has mean 320 and SD 16. A total above 344 corresponds to an average above 5.375. The score is ~24/16=1.5~ either way, so the estimated chance is 0.0668."]);
ask("Total parameters","Each of 36 independent times has mean 12 and variance 36. Give the expectation and variance of the total in that order.",
  d,start(0,0,0),[432,1296],"Variances add for independent observations.",
  "The expected total is ~36(12)=432~.",
  "Its variance is ~36(36)=1296~, giving the pair 432, 1296.","ordered");
ask("A matching total","Thirty-six independent service times have mean 12 and SD 6. What total threshold represents an average above 13?",
  d,start(12,0,1),468,"Use the actual sample size.",
  "Write the event as ~S/36>13~.",
  "Multiplying by 36 gives ~S>468~.");
ask("The total SD","One parcel has mass with SD 6 g. What is the standard deviation in grams of the total mass of 100 independent parcels?",
  d,start(14,1,1),60,"Sum the variances before taking the square root.",
  "The total variance is ~100\\times36=3600~ square grams.",
  "The standard deviation is ~\\sqrt{3600}=60~ g.");
ask("Finish before a deadline","Each of 100 independent operations takes a time with mean 4 and SD 1.5 minutes. Use the CLT to estimate the probability of a total time below 370 minutes to 4 decimal places.",
  d,start(4,0,1),"0.0228","The total SD grows with the square root of the count.",
  "The total has centre 400 and SD 15, giving a score of ~-30/15=-2~.",
  "The approximate chance is ~\\Phi(-2)\\approx0.0228~.","precision");
ask("Capacity exceeded","A box contains 81 independent items, each with mean mass 20 g and SD 3 g. Estimate the chance that their total mass exceeds 1653.75 g to 4 decimal places.",
  d,start(10,1,1),"0.1056","Start with the centre and SD of the total.",
  "The centre is 1620 and the SD is 27 g. The score is ~33.75/27=1.25~.",
  "The estimated upper probability is ~1-\\Phi(1.25)\\approx0.1056~.","precision");

section("Question the approximation",undefined,12,[21,22,24,26],
  "Check the sample size, independence and possible values of the variable. A small sample from a highly skewed population may have a poor normal approximation. A normal curve can assign area to impossible values. If the parent population is normal, independent sample means are exactly normal for every n.",
  ["Negative times?","Independent durations are non-negative with mean 1 and SD 3. At size 9 the mean has SD 1. A normal fit puts ~\\Phi(-1)\\approx0.1587~ below zero, yet the true probability there is zero. This large discrepancy warns us against the fit for such a small sample."]);
ask("Check the support","Sixteen independent lifetimes are all non-negative. What is the exact probability that their mean is negative?",
  e,start(0,0,0),0,"Check the possible values before using a distribution.",
  "The sum of non-negative lifetimes is non-negative.",
  "Dividing by 16 keeps it non-negative, so the exact probability is zero.");
ask("An impossible tail","A non-negative reading has mean 1 and SD 3. For nine independent readings, calculate the probability a fitted normal model assigns below zero for their mean. Give 4 decimal places.",
  e,start(8,1,0),"0.1587","Calculate the fitted area even though the true event is impossible.",
  "The fitted standard error is ~3/3=1~, making zero one standard error below the mean.",
  "The fitted probability is ~\\Phi(-1)\\approx0.1587~. The true probability is zero.","precision");
ask("A more distant boundary","The population mean and SD are both 1. For a sample of size 16 find the standard score of a sample mean equal to zero.",
  e,start(15,0,0),-4,"Express the boundary in standard errors.",
  "The standard error is ~1/4~.",
  "Therefore ~z=(0-1)/(1/4)=-4~.");
ask("Only four observations?","Four independent observations come from a population known to be normal. Which description of their average is correct?",
  e,start(3,1,1),"It is exactly normal","Normal variables have a useful property under linear combinations.",
  "The average is a linear combination of independent normal variables.",
  "Its distribution is exactly normal even for four observations. A CLT approximation is unnecessary.",["An approximation is invalid so no model is possible","It is exactly normal","It is exactly uniform"]);
ask("A large but dependent set","A room thermometer is read 100 times within seconds. Adjacent readings are strongly dependent. Which criticism applies to the usual independent-sample calculation?",
  e,start(6,0,1),"The formula for the standard error may fail","Look at the assumption used when adding variances.",
  "Dependence can introduce additional covariance terms in the variance of the sum.",
  "The standard error need not be ~\\sigma/10~. A large count alone cannot justify it.",["The formula for the standard error may fail","There are too many readings for the CLT","Temperature has no possible mean"]);
ask("An extreme population","A process almost always produces a small value and very rarely a huge value. What can be said about an independent sample of size 35?",
  e,start(11,1,0),"Strong skew can still make the approximation poor","Treat a sample-size guideline as a starting point.",
  "Rare extreme readings may dominate the average in the few samples where they occur.",
  "The CLT describes behaviour as sample size increases. It gives no universal guarantee at 35.",["Its average must be exactly normal","The original readings become symmetric","Strong skew can still make the approximation poor"]);
ask("A fourth of the original spread","If the population SD is positive, how many independent observations give their mean one quarter of the individual SD?",
  e,start(14,1,1),16,"Equate the ratio of SDs to one quarter.",
  "The ratio is ~1/\\sqrt n~, so ~\\sqrt n=4~.",
  "Squaring gives ~n=16~. This controls spread, not the accuracy of a normal fit.");

section("Exit check",undefined,7,[28,29,30],
  "Name the random variable, write its mean and variance and justify the chosen shape. Use the standard deviation of the quantity in the event. For a non-normal population describe the result as an estimate.",
  ["A daily total","A call centre handles 100 independent calls of mean length 6 and SD 2 minutes. The total has centre 600 and SD 20. The event of exceeding 630 minutes has a score of 1.5. By the CLT its estimated probability is ~1-\\Phi(1.5)\\approx0.0668~."]);
ask("Exit · the spread","Independent right-skewed measurements have SD 18. For 81 observations, find the standard error of the mean.",
  a,start(16,0,0),2,"Scale the SD by the square root of n.",
  "Here ~\\sqrt{81}=9~.",
  "The standard error is ~18/9=2~.");
ask("Exit · an average","Independent measurements have mean 40 and SD 5. Use the CLT to estimate the chance that their mean for a sample of 100 exceeds 41, to 4 decimal places.",
  c,start(14,1,1),"0.0228","Use the standard error of 100 readings.",
  "The standard error is 0.5, so 41 has score ~1/0.5=2~.",
  "The upper area is approximately ~1-\\Phi(2)\\approx0.0228~.","precision");
ask("Exit · a total","Each of 64 independent expenditures has mean 15 and SD 3. Find the standard score of a total of 948.",
  d,start(8,1,1),"-1/2","The total has SD ~3\\sqrt{64}~.",
  "The expected total is 960 and the SD is 24.",
  "Hence ~z=(948-960)/24=-1/2~.");

export const s2CentralLimitDeck=assemble(advancedLessons.find(l=>l.id==="s2CentralLimit")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a set of strongly skewed waiting times produce averages with an almost symmetric distribution?",
  objective:"Use the central limit theorem to approximate probabilities for averages and totals and explain when the model may be unreliable.",
  success:"I can distinguish the shape of individual readings from that of a sample mean and select the correct standard deviation.",
  codes:"9709 Probability & Statistics 2 · 6.4 · Sampling and estimation",
  homework:"A workshop processes 64 independent jobs. Individual processing times are moderately skewed with mean 10 and SD 4 minutes. Give an approximate distribution for the average. Estimate the chance the total exceeds 688 minutes. Explain why taking 64 copies of one time would change your calculation.",
  examples,notes:[
    ["Conditions","Independent observations from the same distribution with finite variance."],
    ["Shape","For large n the sample mean is approximately normal."],
    ["Mean","Use centre ~\\mu~ and SD ~\\sigma/\\sqrt n~."],
    ["Sum","Use centre ~n\\mu~ and SD ~\\sigma\\sqrt n~."],
    ["Check","Watch for dependence, severe skew and impossible values."]
  ]
});
