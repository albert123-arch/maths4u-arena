import {advancedLessons} from "./public-advanced-lessons";
import type {S2SamplingMeansModel} from "./public-s2-sample-means-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2SamplingMeansModel>();
const a="s2SamplingMeansOutcome",b="s2SamplingMeansCentre",c="s2SamplingMeansVariance",d="s2SamplingMeansError",e="s2SamplingMeansCopies";
const start=(...v:number[])=>[...v,0];

section("Treat the mean as a random variable",undefined,10,[1,2,4],
  "Before drawing a sample we do not know the observations ~X_1,\\ldots,X_n~. Their average ~\\bar X=(X_1+\\cdots+X_n)/n~ is a random variable too. After observing the sample we call its numerical mean ~\\bar x~. To find the distribution of ~\\bar X~, combine the probabilities of all samples giving the same mean.",
  ["Two draws with replacement","A bag contains cards marked 2 and 8, one of each. Draw twice independently with replacement. The equally likely pairs (2,2), (2,8), (8,2), (8,8) give means 2, 5, 5, 8. The mean 5 occurs with probability ~2/4=1/2~, although no card shows 5."]);
ask("Before the observations","Before four independent readings are taken, what does ~\\bar X~ represent?",
  a,start(0,0,0),"A random variable formed from the four readings","Ask whether the four values are known yet.",
  "The readings can change from sample to sample. Their average is therefore also uncertain.",
  "The symbol represents the random variable for the sample mean. Its observed value is ~\\bar x~.",["The known population mean","A random variable formed from the four readings","Only the largest reading"]);
ask("One observed mean","A sample gives the readings 2, 2, 10, 10. Find the observed mean.",
  a,start(3,0,0),6,"Divide the sum by the number observed.",
  "The readings total ~2+2+10+10=24~.",
  "Therefore ~\\bar x=24/4=6~.");
ask("All orders count","Four independent readings each give 2 or 10 with equal probability. Calculate ~P(\\bar X=6)~.",
  a,start(6,0,0),"3/8","Find the number of tens needed, then count the arrangements.",
  "Two tens give total 24. There are ~\\binom{4}{2}=6~ such orders among 16 equally likely ones.",
  "The probability is ~6/16=3/8~.");
ask("Unequal chances","Each of four independent draws gives 10 with probability ~1/4~ and 2 otherwise. Find ~P(\\bar X=4)~.",
  a,start(1,1,0),"27/64","A total of 16 needs exactly one high value.",
  "There are four positions for the 10, each arrangement having probability ~(1/4)(3/4)^3~.",
  "Their total probability is ~4(1/4)(3/4)^3=27/64~.");
ask("List the possibilities","Four independent readings each take 4 or 12 with equal probability. How many different values can their mean take?",
  a,start(15,0,1),5,"Count possible numbers of high readings.",
  "With k high readings, the mean is ~(16+8k)/4=4+2k~.",
  "The five counts from 0 through 4 give five different means, 4 through 12 in steps of 2.");

section("Track the centre",undefined,10,[6,7,9,10],
  "For an independent random sample from a population with finite mean ~\\mu~, let ~S=X_1+\\cdots+X_n~. Adding expectations gives ~E(S)=n\\mu~. Dividing the sum by n gives ~E(\\bar X)=\\mu~. This describes the average over repeated samples. A particular sample can lie above or below it.",
  ["A tray of fruit","The mean mass of one fruit is 145 g. For a random tray of six the expected total is ~6\\times145=870~ g. The expected tray average is ~870/6=145~ g. The actual six masses need not average exactly 145 g."]);
ask("Expected reading","A measurement has population mean 42.5. Find the expected mean of an independent random sample of 20 measurements.",
  b,start(0,0,0),"85/2","Use the relationship between the population and sample means.",
  "The expected total is ~20\\times42.5=850~.",
  "The expected mean is ~850/20=42.5=85/2~.");
ask("A total from two values","Each of five independent draws gives 8 or 10 with equal probability. Find the expected sum.",
  b,start(4,1,1),45,"Find the expectation of one draw first.",
  "A single draw has mean ~(8+10)/2=9~.",
  "For five draws, ~E(S)=5\\times9=45~.");
ask("Work backwards","The expected total for 10 readings from the same population is 360. What is the expected mean for a fresh sample of 25 readings?",
  b,start(9,0,0),36,"Recover the common population mean.",
  "From ~10\\mu=360~ we get ~\\mu=36~.",
  "The expected mean for the new sample is still 36, regardless of its size.");
ask("A scale adjustment","An instrument has mean output 12. Every recorded value X is converted to ~3X-4~. What is the expected mean of seven converted readings?",
  b,start(6,0,1),32,"Apply the conversion to the expectation of a reading.",
  "Each converted reading has expectation ~3(12)-4=32~.",
  "The converted total has expectation ~7(32)~. Dividing by 7 gives 32.");
ask("An expected mean is not a promise","A sample mean has expectation 9. Which statement must hold?",
  b,start(8,1,0),"The probability-weighted average of the possible sample means is 9","Use the definition of expectation.",
  "Expectation combines possible values using their probabilities as weights.",
  "This weighted average is 9. Individual observations and individual sample means may differ from 9.",["Every sample mean equals 9","Every possible observation equals 9","The probability-weighted average of the possible sample means is 9"]);

section("Calculate the variance",undefined,11,[11,12,14,15],
  "With independent observations each of variance ~\\sigma^2~, variances add to give ~\\operatorname{Var}(S)=n\\sigma^2~. Scaling a variable by ~1/n~ scales its variance by ~1/n^2~. Thus ~\\operatorname{Var}(\\bar X)=n\\sigma^2/n^2=\\sigma^2/n~. These results do not require a normal population.",
  ["Total versus average","A reading has variance 16. For eight independent readings, the total has variance ~8(16)=128~. The average has variance ~128/8^2=2~. The shortcut ~16/8=2~ gives the same result."]);
ask("Use the population variance","The variance of one reading is 36. Find the variance of the mean of nine independent readings.",
  c,start(0,0,0),4,"Divide the population variance by the sample size.",
  "The variance of the sum is ~9(36)=324~.",
  "Dividing by ~9^2~ gives ~324/81=4~.");
ask("Two variance scales","Four independent observations each have standard deviation 4. Give the variance of the total and then the variance of the mean.",
  c,start(3,1,1),[64,4],"Square the SD before scaling.",
  "The population variance is 16, so the variance of the total is ~4(16)=64~.",
  "The variance of the mean is ~64/4^2=4~.","ordered");
ask("Recover the individual variance","A sample mean based on 12 independent observations has variance ~5/3~. Find the population variance.",
  c,start(11,0,0),20,"Undo division by the sample size.",
  "The equation is ~\\sigma^2/12=5/3~.",
  "Hence ~\\sigma^2=12(5/3)=20~.");
ask("Change the sample size","For independent samples from the same population, the mean of 4 observations has variance 9. Find the variance of the mean of 16.",
  c,start(15,1,0),"9/4","The population variance is fixed.",
  "From the first sample size, ~\\sigma^2=4\\times9=36~.",
  "At size 16 the variance becomes ~36/16=9/4~.");
ask("An incorrect divisor","A student says that dividing a total by n divides its variance by n. What is the correct divisor of the variance of the total?",
  c,start(8,0,1),"~n^2~","Use the scaling rule for variance.",
  "The mean is the total multiplied by ~1/n~. The variance scales by the square of this factor.",
  "Hence ~\\operatorname{Var}(\\bar X)=\\operatorname{Var}(S)/n^2~.",["~n~","~n^2~","~\\sqrt n~"]);

section("Set a precision goal",undefined,10,[16,17,19],
  "The standard deviation of the sample mean is its standard error, ~\\sigma/\\sqrt n~. It has the units of an observation. For a positive target d, the condition ~\\sigma/\\sqrt n\\le d~ is equivalent to ~n\\ge(\\sigma/d)^2~. Use the least whole number that satisfies the actual inequality.",
  ["Limit the standard error","A filling process has SD 7 ml. To make the standard error of the mean at most 2 ml, require ~n\\ge(7/2)^2=12.25~. Take 13 independent fills. At 12 the standard error is still greater than 2 ml."]);
ask("A standard error","A population has standard deviation 12 cm. Find the standard error in cm of the mean for 36 independent observations.",
  d,start(0,0,0),2,"Divide the SD by the square root of the sample size.",
  "The square root of 36 is 6.",
  "Hence the standard error is ~12/6=2~ cm.");
ask("Minimum sample size","The population SD is 6. What is the smallest independent sample size giving a standard error at most 2?",
  d,start(8,1,1),9,"Equality is permitted.",
  "Solve ~6/\\sqrt n\\le2~ to get ~n\\ge9~.",
  "At ~n=9~ the standard error equals 2, so 9 is sufficient.");
ask("A strict target","The population SD is 6. Find the least sample size for which the standard error of the mean is strictly below 2.",
  d,start(9,1,1),10,"Check the boundary against the wording.",
  "The strict inequality ~6/\\sqrt n<2~ requires ~n>9~.",
  "At 9 the standard error equals 2. The first valid integer is 10.");
ask("Halve the uncertainty","An independent sample of 16 has a certain standard error for its mean. How large must a new sample be to halve this standard error, assuming the same positive population SD?",
  d,start(15,0,0),64,"Halve the reciprocal square root.",
  "We require ~\\sigma/\\sqrt n=\\sigma/(2\\sqrt{16})~.",
  "Hence ~\\sqrt n=8~ and ~n=64~.");
ask("From variance to an SD","The population variance is 50. Find the standard error of the mean of 20 independent observations to 3 decimal places.",
  d,start(12,0,1),1.581,"First calculate the variance of the sample mean.",
  "The mean has variance ~50/20=2.5~.",
  "Its standard error is ~\\sqrt{2.5}\\approx1.581~.");

section("Check the independence assumption",undefined,12,[21,22,24,26],
  "Repeating one recorded value does not produce a fresh random sample. If every entry equals the same random X then the average is X, so its variance is unchanged. For independent draws the variance decreases. Check the method that produced the data before using the formula.",
  ["One sensor reading copied","A sensor reads 0 or 2 with equal chance. The mean is 1 and the variance is 1. Four independent readings have average with variance ~1/4~. Four copies of a single reading have average ~4X/4=X~, with variance 1."]);
ask("One binary reading","A reading takes 0 and 2 with equal probabilities. Find its variance.",
  e,start(0,0,0),1,"Use squared distances from the mean.",
  "The mean is ~0(1/2)+2(1/2)=1~.",
  "Both possible readings are one unit from the mean, so the expected squared distance is 1.");
ask("An exact middle","Four independent readings each give 0 or 2 with probability one half each. Find the probability that the mean is exactly 1.",
  e,start(3,0,0),"3/8","The total must equal 4.",
  "Exactly two readings must be 2. There are ~\\binom{4}{2}=6~ arrangements.",
  "Dividing by 16 equally likely sequences gives ~3/8~.");
ask("Copied middle","A single reading, 0 or 2 with equal probability, is copied into four positions. What is the probability that their mean is 1?",
  e,start(3,1,0),0,"List the two possible records.",
  "The records are four zeros or four twos. Their means are 0 and 2 respectively.",
  "A mean of 1 is impossible, so its probability is zero.");
ask("All equal","Five independent readings each take 0 or 2 with equal probability. What is the chance that all five values are equal?",
  e,start(4,0,1),"1/16","Include the two extreme outcomes.",
  "The probability of all zeros is ~1/32~ and the probability of all twos is ~1/32~.",
  "These events are disjoint, so the answer is ~2/32=1/16~.");
ask("No new information","A measurement X has variance 9. If the same observed value is entered nine times, find the variance of the resulting average over repeated experiments.",
  e,start(8,1,1),9,"Express the average as a multiple of X.",
  "The average of nine copies is ~9X/9=X~.",
  "Its variance is the original 9. Treating the copies as independent would give an incorrect variance of 1.");
ask("Independent alternative","Nine independent measurements each have variance 9. Find the variance of their mean.",
  e,start(8,0,0),1,"Check that the measurements are independent.",
  "The total has variance ~9\\times9=81~.",
  "The mean has variance ~81/9^2=1~.");
ask("Question the model","A recorder saves each observation twice. An analyst treats all saved entries as independent. What fails?",
  e,start(12,1,0),"Copies are perfectly linked to the original readings","Consider what knowing the first copy tells you.",
  "Its partner is already known, so the two entries do not provide independent measurements of a varying quantity.",
  "The usual independent variance reduction cannot be based on the doubled count.",["Copies are perfectly linked to the original readings","Doubling entries doubles the sample mean","Every duplicated reading becomes zero"]);

section("Exit check",undefined,7,[28,29,30],
  "Identify the statistic first. For independent observations, add variances for a total, divide the population variance by n for a mean, and take a square root for the standard error.",
  ["A collection of parcels","Parcel mass has mean 3 kg and variance 0.64 square kilograms. For 16 independent parcels, the average mass has expectation 3 kg, variance ~0.64/16=0.04~ square kilograms and standard error 0.2 kg."]);
ask("Exit · expectation","The expected sum of 15 observations with a common mean is 270. Find the expected sample mean.",
  b,start(4,0,1),18,"Divide the expected total by the sample size.",
  "The sample mean is the sum divided by 15.",
  "Its expectation is ~270/15=18~.");
ask("Exit · variance","An independent random sample of size 6 is taken from a population with SD 3. Find the variance of the sample mean.",
  c,start(5,1,0),"3/2","Convert SD to variance.",
  "The population variance is ~3^2=9~.",
  "The sample mean has variance ~9/6=3/2~.");
ask("Exit · design","Find the minimum independent sample size for a population SD of 4 and a required standard error no greater than 1.",
  d,start(15,0,0),16,"Set up the non-strict inequality.",
  "The requirement ~4/\\sqrt n\\le1~ implies ~n\\ge16~.",
  "A sample of 16 gives standard error 1, meeting the target exactly.");

export const s2SamplingMeansDeck=assemble(advancedLessons.find(l=>l.id==="s2SamplingMeans")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a sample mean take a value that no individual observation can take?",
  objective:"Find the centre and variance of a sample mean and choose a sample size to meet a standard error target.",
  success:"I can build a sampling distribution, distinguish the mean from the sum and explain where independence is needed.",
  codes:"9709 Probability & Statistics 2 · 6.4 · Sampling and estimation",
  homework:"An independent draw gives 1 or 7 with equal chance. List the possible means and their probabilities for two draws. Calculate the expectation and variance of that mean. Find the smallest number of independent draws for which the standard error is at most 0.5.",
  examples,notes:[
    ["Statistic","Before sampling, ~\\bar X~ is a random variable."],
    ["Centre","~E(\\bar X)=\\mu~."],
    ["Variance","For independent observations, ~\\operatorname{Var}(\\bar X)=\\sigma^2/n~."],
    ["Standard error","~\\sigma/\\sqrt n~ has the same units as X."],
    ["Design","For a target of at most d, require ~n\\ge(\\sigma/d)^2~."]
  ]
});
