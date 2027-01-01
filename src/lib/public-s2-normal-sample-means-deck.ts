import {advancedLessons} from "./public-advanced-lessons";
import type {S2NormalMeansModel} from "./public-s2-normal-sample-means-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2NormalMeansModel>();
const a="s2NormalMeansRepeats",b="s2NormalMeansTail",c="s2NormalMeansLimits",d="s2NormalMeansInverse",e="s2NormalMeansDesign";
const start=(...v:number[])=>[...v,0];

section("Start with the parent distribution",undefined,10,[1,2,4],
  "For n independent readings from ~\\mathrm N(\\mu,\\sigma^2)~, the sample mean is exactly ~\\mathrm N(\\mu,\\sigma^2/n)~. The second parameter is a variance. A linear combination of independent normal variables is normal, so this holds even for a small sample. Compare the bars from repeated samples with their theoretical probabilities.",
  ["Four readings from a gauge","Readings are independent with distribution ~\\mathrm N(20,16)~. A mean of four readings has distribution ~\\mathrm N(20,4)~ and SD 2. A mean of sixteen has distribution ~\\mathrm N(20,1)~ and SD 1. Repeating the experiment gives a narrower cluster of means at size 16."]);
ask("Exact or approximate?","Three independent observations are drawn from a normal population. What can be said about their mean?",
  a,start(0,0,0),"It is exactly normal","Use the shape of the original population.",
  "The mean is a linear combination with weights ~1/3~ of three independent normal variables.",
  "Such a combination is exactly normal. A large sample is unnecessary here.",["It is exactly normal","It is normal only for samples of at least 30","Its distribution must be uniform"]);
ask("Two parameters","For a random sample of size 4 from ~\\mathrm N(20,16)~, give the mean and variance of ~\\bar X~ in that order.",
  a,start(3,0,0),[20,4],"Identify which quantity is divided by 4.",
  "The mean stays at 20. The population variance is 16.",
  "Divide the variance by the sample size to obtain ~16/4=4~. The requested pair is 20, 4.","ordered");
ask("A narrower cluster","A normal population has SD 4. Find the standard deviation of means from independent samples of 16 observations each.",
  a,start(15,0,1),1,"Work with SD directly.",
  "The standard error is ~4/\\sqrt{16}~.",
  "It equals 1. Repeating the sampling experiment estimates this spread.");
ask("Recover the original spread","The mean of nine independent normal observations has variance 4. Find the population standard deviation.",
  a,start(8,1,0),6,"First recover the population variance.",
  "Since ~\\sigma^2/9=4~, the population variance is 36.",
  "Taking its positive square root gives ~\\sigma=6~.");
ask("More repetitions","A simulation repeats samples of size 6 from the same normal population. If the number of repetitions rises from 600 to 6000, what happens to the theoretical SD of each sample mean?",
  a,start(5,0,1),"It stays the same","Separate the size of a sample from how often it is drawn.",
  "Each mean is still based on six observations. Its theoretical SD remains ~\\sigma/\\sqrt6~.",
  "More repetitions help estimate that SD but do not change it.",["It is divided by 10","It is divided by the square root of 10","It stays the same"]);

section("Standardise the right variable",undefined,10,[6,7,9,10],
  "For a mean use ~Z=(\\bar X-\\mu)/(\\sigma/\\sqrt n)~. For an individual observation use ~Z=(X-\\mu)/\\sigma~. Write ~\\Phi(z)=P(Z\\le z)~ for a standard normal variable. An upper tail has probability ~1-\\Phi(z)~. Keep full precision until the last step.",
  ["A single reading and a batch","Normal readings have mean 20 and SD 4. The probability that one exceeds 22 is ~1-\\Phi(0.5)\\approx0.3085~. For the mean of 16 independent readings the SD is 1. Now the probability is ~1-\\Phi(2)\\approx0.0228~. Both calculations use the same physical threshold."]);
ask("Find a standard score","A random sample of 16 comes from ~\\mathrm N(20,16)~. What standard score corresponds to a sample mean of 16?",
  b,start(0,0,0),-4,"Find the standard error before subtracting.",
  "The mean has standard deviation ~4/\\sqrt{16}=1~.",
  "The score is ~(16-20)/1=-4~.");
ask("Lower probability","For 16 independent observations from ~\\mathrm N(20,16)~, find ~P(\\bar X<21)~ to 4 decimal places.",
  b,start(10,0,0),"0.8413","The threshold is one standard error above 20.",
  "The standard error is 1 and the score is ~(21-20)/1=1~.",
  "The probability is ~\\Phi(1)\\approx0.8413~.","precision");
ask("High batch mean","The fill volume in ml is normal with mean 50 and SD 6. For nine independent fills find the chance that the mean exceeds 54 ml to 4 decimal places.",
  b,start(12,0,1),"0.0228","Change the SD to the standard error.",
  "The mean has SD ~6/3=2~ ml, so 54 has score ~4/2=2~.",
  "The required upper probability is ~1-\\Phi(2)\\approx0.0228~.","precision");
ask("An individual reading","For a single reading ~X\\sim\\mathrm N(20,16)~, calculate ~P(X<22)~ to 4 decimal places.",
  b,start(12,1,0),"0.6915","The random variable here is one reading.",
  "Its SD is 4, giving the score ~(22-20)/4=0.5~.",
  "Thus ~P(X<22)=\\Phi(0.5)\\approx0.6915~.","precision");
ask("Below target","Normal rod lengths have mean 80 cm and SD 10 cm. For a random sample of 25 find the chance that the mean is below 77 cm to 4 decimal places.",
  b,start(5,0,0),"0.0668","A below-mean threshold has a negative score.",
  "The standard error is ~10/5=2~ cm. The score is ~-3/2=-1.5~.",
  "The probability is ~\\Phi(-1.5)\\approx0.0668~.","precision");

section("Use two boundaries",undefined,11,[11,12,14,15],
  "For an interval calculate a standard score for each end using the same standard error. Subtract the lower left-tail probability from the upper one. For the probability outside the interval subtract the inside probability from one. Double a tail only when the cuts are symmetric about the mean.",
  ["An asymmetric acceptance band","The sample mean has distribution ~\\mathrm N(30,4)~. Between 27 and 34 its scores go from ~-1.5~ to 2. The probability is ~\\Phi(2)-\\Phi(-1.5)\\approx0.9104~. The remaining ~0.0896~ is split unequally between the two tails."]);
ask("Symmetric scores","The mean of four independent readings from ~\\mathrm N(20,16)~ must lie between 17 and 23. Give the two standard scores, lower first.",
  c,start(0,0,0),["-3/2","3/2"],"The standard error is 2.",
  "Standardising 17 gives ~(17-20)/2=-3/2~.",
  "At 23 the score is ~(23-20)/2=3/2~.","ordered");
ask("Inside a central band","A random sample of size 4 comes from ~\\mathrm N(20,16)~. Calculate ~P(18<\\bar X<22)~ to 4 decimal places.",
  c,start(7,0,0),"0.6827","Express the two endpoints in standard errors.",
  "The mean has SD 2. The scores are −1 and 1.",
  "The probability is ~\\Phi(1)-\\Phi(-1)\\approx0.6827~.","precision");
ask("Both outer tails","A sample mean has distribution ~\\mathrm N(20,4)~. Find the probability that it differs from 20 by more than 4, to 4 decimal places.",
  c,start(15,0,1),"0.0455","Use both tails beyond two standard deviations.",
  "The endpoints 16 and 24 have scores −2 and 2.",
  "The outside probability is ~2[1-\\Phi(2)]\\approx0.0455~.","precision");
ask("An asymmetric interval","A sample of 25 independent items comes from a normal population of mean 30 and SD 5. Find ~P(29<\\bar X<32)~ to 4 decimal places.",
  c,start(3,1,0),"0.8186","Keep the two scores separate.",
  "The standard error is 1, giving limits −1 and 2.",
  "The probability is ~\\Phi(2)-\\Phi(-1)\\approx0.8186~.","precision");
ask("A tighter process","Normal weights have mean 20 g and SD 4 g. Find the chance that the average of 25 independent weights lies outside 18.8 to 21.2 g, to 4 decimal places.",
  c,start(9,1,1),"0.1336","The two boundaries are equally distant from 20.",
  "The standard error is 0.8 g, so the limits are ~\\pm1.2/0.8=\\pm1.5~.",
  "Both tails together give ~2[1-\\Phi(1.5)]\\approx0.1336~.","precision");

section("Find a boundary from its probability",undefined,10,[16,17,19],
  "Convert a given tail to a left area p. Find the standard normal value ~z_p~ with ~\\Phi(z_p)=p~. The corresponding sample mean is ~\\mu+z_p\\sigma/\\sqrt n~. Check whether the answer should be above or below the centre.",
  ["A lower warning mark","For samples of 16 from ~\\mathrm N(60,64)~, the standard error is 2. The lower 10 percent ends at ~60+2\\Phi^{-1}(0.10)\\approx57.437~. The negative score places the warning mark below 60."]);
ask("Find the 90th percentile","For four independent readings from ~\\mathrm N(20,16)~, calculate the 90th percentile of the sample mean to 3 decimal places.",
  d,start(0,0,0),22.563,"Use left area 0.90.",
  "The standard error is 2 and ~z_{0.90}\\approx1.281552~.",
  "The cut is ~20+2z_{0.90}\\approx22.563~.");
ask("A large upper area","For a mean of 25 independent observations from ~\\mathrm N(20,16)~, find c if ~P(\\bar X>c)=0.95~. Give 3 decimal places.",
  d,start(15,1,1),18.684,"The left area is only 0.05.",
  "The mean has SD 0.8. The standard score is ~\\Phi^{-1}(0.05)\\approx-1.644854~.",
  "Thus ~c=20+0.8\\Phi^{-1}(0.05)\\approx18.684~.");
ask("A top-tenth cutoff","The parent distribution is ~\\mathrm N(100,25)~. For an independent sample of 25, find the cut exceeded by 10 percent of sample means to 3 decimal places.",
  d,start(0,1,1),101.282,"Area 0.10 above means 0.90 below.",
  "The standard error is ~5/5=1~.",
  "The cut is ~100+\\Phi^{-1}(0.9)\\approx101.282~.");
ask("Upper end of a central interval","Independent samples of 16 come from a normal population with mean 30 and SD 12. Find the upper end of the central 95 percent of sample means to 3 decimal places.",
  d,start(14,0,0),"35.880","Split the unused 5 percent equally.",
  "The left area at the upper end is 0.975 and the standard error is 3.",
  "The endpoint is ~30+3\\Phi^{-1}(0.975)\\approx35.880~.","precision");
ask("Infer the original SD","For a random sample of size 9 from a normal population of mean 50, the sample mean 55 has standard score 1.5. Find the population SD.",
  d,start(10,1,0),10,"Solve the standardisation equation for the unknown SD.",
  "Write ~1.5=(55-50)/(\\sigma/3)=15/\\sigma~.",
  "Rearranging gives ~\\sigma=15/1.5=10~.");

section("Choose n for a probability goal",undefined,12,[21,22,24,26],
  "Suppose the mean of a random sample from a normal population must be within d of ~\\mu~ with probability at least p. By symmetry the upper boundary has left area at least ~(1+p)/2~. Require ~d\\sqrt n/\\sigma\\ge z_{(1+p)/2}~. Square the positive quantities, round n up and check the boundary.",
  ["Plan a weighing experiment","The population SD is 3 g. For a probability of at least 0.95 within 1 g, require ~n\\ge(1.959964\\times3)^2\\approx34.573~. Take 35 independent weights. With 34, the boundary score ~\\sqrt{34}/3~ is less than 1.959964."]);
ask("Split the unused area","What left probability at the upper endpoint corresponds to the central 90 percent of a normal distribution?",
  e,start(0,0,0),"19/20","Divide the remaining 10 percent between the tails.",
  "Each tail has area 0.05.",
  "The left probability is ~1-0.05=0.95=19/20~.");
ask("A 90 percent goal","A normal population has SD 4. Find the least independent sample size giving probability at least 0.90 that the mean is within 2 of the population mean.",
  e,start(10,0,0),11,"Use the standard normal 95th percentile.",
  "The condition is ~n\\ge(4z_{0.95}/2)^2\\approx10.822~.",
  "Round up to 11. A size of 10 gives a boundary score below ~z_{0.95}~.");
ask("A 95 percent goal","For a normal population with SD 4, find the least independent sample size giving at least 95 percent probability within 2 of the population mean.",
  e,start(15,0,1),16,"Use the upper 2.5 percent point.",
  "The lower bound is ~n\\ge(4z_{0.975}/2)^2\\approx15.366~.",
  "A sample of 16 meets it while 15 does not.");
ask("Allow more variation","The population is normal with SD 6. Find the least independent sample size for a probability of at least 0.95 within 2 of the population mean.",
  e,start(16,1,1),35,"Increasing SD increases the required sample size.",
  "The minimum must satisfy ~n\\ge(6z_{0.975}/2)^2\\approx34.573~.",
  "Take 35. Checking 34 gives a boundary score smaller than the required quantile.");
ask("Reduce the tolerance","A fixed central probability is reached exactly with 20 independent normal observations and a tolerance of 4 units. What sample size gives the same probability with tolerance 2 and the same population SD?",
  e,start(12,1,0),80,"Keep the standard score at both endpoints unchanged.",
  "Require ~2\\sqrt n=4\\sqrt{20}~ after cancelling the common SD.",
  "Squaring gives ~4n=16(20)~, hence ~n=80~.");
ask("Check a design","A normal population has SD 8. With 16 independent observations, find the probability that the mean is within 3 of the true mean to 4 decimal places.",
  e,start(6,0,1),"0.8664","Work out the achieved boundary score.",
  "The standard error is ~8/4=2~ and the boundaries have scores ~\\pm1.5~.",
  "The probability is ~2\\Phi(1.5)-1\\approx0.8664~.","precision");
ask("A one-sided goal","Independent readings are normal with mean 12 and SD 5. Find the smallest sample size for which ~P(\\bar X<14)\\ge0.95~.",
  e,start(9,1,1),17,"Only one upper limit is specified.",
  "Use ~2\\sqrt n/5\\ge z_{0.95}~ to obtain ~n\\ge(5z_{0.95}/2)^2\\approx16.910~.",
  "The least whole number is 17. This time the upper tail alone has allowance 0.05.");

section("Exit check",undefined,7,[28,29,30],
  "Decide whether the event involves an individual, a total or a mean. State the sampling distribution, sketch the relevant tail and use the appropriate standard deviation.",
  ["A timing check","A time has distribution ~\\mathrm N(40,9)~ seconds in the sense that its mean is 40 seconds and variance 9 square seconds. For a sample of nine independent times the mean has SD 1 second. The chance that it exceeds 41 seconds is ~1-\\Phi(1)\\approx0.1587~."]);
ask("Exit · spread","Nine independent normal observations each have variance 81. Find the variance of their mean.",
  a,start(8,0,0),9,"Use the variance rule.",
  "Divide the individual variance 81 by the sample size 9.",
  "The variance of the mean is ~81/9=9~.");
ask("Exit · upper tail","A sample mean is distributed as ~\\mathrm N(12,4)~. Find the chance it exceeds 14 to 4 decimal places.",
  b,start(10,0,1),"0.1587","The second parameter is variance.",
  "The standard score of 14 is ~(14-12)/2=1~.",
  "The upper tail is ~1-\\Phi(1)\\approx0.1587~.","precision");
ask("Exit · half the area","Independent samples of 16 come from a normal population of mean 75 and SD 8. Find the value exceeded by exactly half of all sample means.",
  d,start(8,0,1),75,"Use symmetry.",
  "The mean has a normal distribution centred at 75 with standard error 2.",
  "Half of that distribution lies above its centre, so the boundary is 75.");

export const s2NormalMeansDeck=assemble(advancedLessons.find(l=>l.id==="s2NormalMeans")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"How can a single reading often exceed a limit while the mean of sixteen rarely does?",
  objective:"Use the exact normal distribution of a sample mean for probabilities, cutoffs and minimum sample sizes.",
  success:"I can justify normality, choose the right standard error and check that an integer sample size meets the stated probability.",
  codes:"9709 Probability & Statistics 2 · 6.4 · Sampling and estimation",
  homework:"An individual mass is normal with mean 80 g and SD 6 g. Give the distribution of the mean of nine independent masses. Calculate the probability that this mean lies from 78 to 83 g. Find the smallest independent sample size giving at least 90 percent probability within 1 g of 80 g.",
  examples,notes:[
    ["Shape","Independent normal observations give an exactly normal sample mean."],
    ["Parameters","~\\bar X\\sim\\mathrm N(\\mu,\\sigma^2/n)~."],
    ["Scores","Divide the displacement by ~\\sigma/\\sqrt n~."],
    ["Cutoff","Convert to a left area p and calculate ~\\mu+z_p\\sigma/\\sqrt n~."],
    ["Design","Use the correct number of tails and check the nearest integer sizes."]
  ]
});
