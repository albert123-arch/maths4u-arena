import {advancedLessons} from "./public-advanced-lessons";
import type {FSCriticalRegionsModel} from "./public-fs-critical-regions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSCriticalRegionsModel>();
const side="fsPreselectTail",shift="fsNullShift",split="fsCriticalSplit",area="fsPValueArea",rule="fsEvidenceThreshold";
const start=(...v:number[])=>[...v,0];

section("State the question about the population",undefined,10,[1,2,4],
  "Define the population parameter in context. The null hypothesis ~H_0~ specifies a reference value. The alternative ~H_1~ expresses what the study seeks evidence for. Use a right tail for an increase, a left tail for a decrease and both tails for any change. Choose the direction and the significance level before inspecting the sample. Write hypotheses about the parameter.",
  ["Translate a production question","A printer has a mean setup time of 12 minutes. The study asks whether new software reduces this. Let ~\\mu~ be the population mean time with the software. Test ~H_0:\\mu=12~ against ~H_1:\\mu<12~ using a lower tail. The observed sample mean will help evaluate these statements."]);
ask("Define the parameter","A lab asks whether the mean life of its redesigned lamp exceeds 50 hours. Which quantity should the hypotheses refer to?",
  side,start(5,0),"Population mean life of redesigned lamps","Identify the whole population to which the decision should apply.",
  "The observed lamps supply a sample. The question concerns the average life over the redesigned production process.",
  "Define ~\\mu~ as that population mean, measured in hours. A sample mean is evidence about it.",
  ["Largest lifetime in this sample","Population mean life of redesigned lamps","Number tested","Observed mean of these lamps"]);
ask("Select a one-sided alternative","A coating process is claimed to have population mean thickness 50 units. A study is designed to detect excess thickness. With ~H_0:\\mu=50~, which alternative is appropriate?",
  side,start(4,0),"μ > 50","Translate excess into a direction in the population.",
  "Excess thickness means that the population mean is above 50.",
  "Use ~H_1:\\mu>50~ and an upper critical region. A low observation would not support the stated alternative.",
  ["μ ≠ 50","μ < 50","μ > 50","Sample mean > 50"]);
ask("Choose a reduction test","A route used to take 50 minutes on average. Let ~\\mu~ be the population mean time for the new route. The question asks whether the new route saves time. Choose the hypotheses.",
  side,start(2,1),"H₀: μ = 50, H₁: μ < 50","A time saving is a decrease in the mean time.",
  "The reference value is 50 minutes. Put the equality in the null hypothesis.",
  "The alternative must use the lower side, ~\\mu<50~, since the specific claim is a saving.",
  ["H₀: μ = 50, H₁: μ < 50","H₀: μ < 50, H₁: μ = 50","H₀: μ = 50, H₁: μ > 50","H₀: μ = 50, H₁: μ ≠ 50"]);
ask("Treat either direction as important","An instrument must deliver a mean of 50 ml. Both underfilling and overfilling matter. Which alternative tests whether the population mean has changed?",
  split,start(4,1),"μ ≠ 50","A discrepancy can have either sign.",
  "Underfilling corresponds to ~\\mu<50~ and overfilling to ~\\mu>50~.",
  "Together these give ~H_1:\\mu\\ne50~. Use a two-sided test about ~H_0:\\mu=50~.",
  ["μ > 50","μ < 50","μ = 50","μ ≠ 50"]);
ask("Keep a prespecified tail","A study chose an upper-tailed test for an increase in mean output. Its observed z-value is −2.3. Which response preserves the planned test?",
  side,start(0,0),"Keep the upper tail and report insufficient evidence of an increase","The direction was set before the measurements were collected.",
  "A negative deviation points away from the proposed increase. It cannot fall in the upper critical region at a conventional 5% level.",
  "Keep the upper test. Selecting a lower tail after seeing the result changes the false-rejection rate of the procedure.",
  ["Switch to a lower test after seeing the sign","Use the absolute z in the planned right tail","Keep the upper tail and report insufficient evidence of an increase","Declare no difference in the population"]);

section("Build the null distribution",undefined,10,[6,7,9,10],
  "For an independent random sample from a normal population with known standard deviation ~\\sigma~, use ~\\bar X\\sim\\mathrm N(\\mu_0,\\sigma^2/n)~ under ~H_0~. Standardise the observation using ~z=(\\bar x-\\mu_0)/(\\sigma/\\sqrt n)~. Its reference distribution is standard normal. For small samples with unknown population variance a different reference law is required.",
  ["Standardise a sample result","For normal independent measurements, suppose the population standard deviation is known to be 8 and the null mean is 100. With ~n=16~ the standard error is 2. An observed mean of 96 gives ~z=(96-100)/2=-2~. In a lower test at 5% this falls below the boundary −1.645. There is evidence that the mean is below 100."]);
ask("Complete the null model","A random sample of 9 independent readings is taken from a normal population of known standard deviation 6. Under ~H_0:\\mu=50~, give the mean then variance of the sampling distribution of the mean.",
  shift,start(4,0),[50,4],"The null sets the centre. The variance of a mean divides by the sample size.",
  "Under the null the sampling mean is 50 and the sampling variance is ~6^2/9=4~.",
  "Thus the reference law is ~\\mathrm N(50,4)~. Its standard deviation is 2.","ordered");
ask("Measure a positive departure","A normal population has known standard deviation 6. Nine independent observations have mean 52. Find z for a test of ~\\mu=50~.",
  shift,start(8,0),1,"Divide by the standard error of nine observations.",
  "The standard error is ~6/\\sqrt9=2~.",
  "The difference from the null value is 2, so ~z=2/2=1~.");
ask("Change the sample size","A normal population has known standard deviation 6. A sample of 36 independent observations has mean 52. Find z under a null mean of 50.",
  shift,start(8,1),2,"The numerator stays at 2 but the uncertainty is smaller.",
  "The standard error is ~6/\\sqrt{36}=1~.",
  "Therefore ~z=(52-50)/1=2~. Quadrupling the sample size doubles z for this fixed departure.");
ask("Preserve the sign","For an independent normal sample of size 36, the mean is 48.5 and the population standard deviation is known to be 6. Calculate z for ~H_0:\\mu=50~.",
  shift,start(1,1),"-3/2","Subtract the reference from the observation in that order.",
  "The standard error is 1. The sample mean is below the reference by 1.5.",
  "Thus ~z=(48.5-50)/1=-1.5~. Its sign matters in a one-sided test.");
ask("Recover the measured mean","For a normal test with null mean 50, known population standard deviation 6 and ~n=9~, the signed z-value is −0.75. Recover the observed mean.",
  shift,start(1,0),"97/2","Multiply z by its standard error before adding the null mean.",
  "The standard error is ~6/3=2~. Therefore ~\\bar x-50=(-0.75)(2)=-1.5~.",
  "The observation is ~\\bar x=48.5=97/2~.");

section("Place a critical region",undefined,11,[11,12,14,15],
  "A critical region contains results for which the test rejects the null. For the continuous null models used here its total probability under the null is the significance level ~\\alpha~. Rejecting a true null is a Type I error. With a symmetric two-sided test put ~\\alpha/2~ at each end. Work with unrounded boundaries where available.",
  ["Return to the measurement scale","For an upper test on a normal population with known standard deviation 10 and ~n=25~, the null mean is 40. Use the 5% critical value 1.645. Reject for ~\\bar x>40+1.645(2)=43.29~ using this rounded boundary. A sample mean of 44 exceeds the boundary."]);
ask("Allocate a two-sided level","A standard normal test uses total significance 5% and a two-sided alternative. Give the probability in each critical tail as a decimal.",
  split,start(3,1),"0.025","The two disjoint tail areas must add to the level.",
  "The total probability is ~5/100=0.05~.",
  "Symmetry gives ~0.05/2=0.025~ in each tail.");
ask("Choose the cumulative table level","A two-sided test uses a standard normal reference at 2% significance. Which cumulative probability must be used to find the positive critical value?",
  split,start(4,1),"0.99","A cumulative table gives the area to the left.",
  "The upper tail has probability ~0.02/2=0.01~.",
  "The level to its left is ~1-0.01=0.99~.");
ask("Compare two planned studies","Two studies each obtain ~z=1.75~. One planned an upper test with critical value 1.645. The other planned a two-sided test with critical magnitudes 1.960. Which rejects its null?",
  split,start(3,0),"Only the upper test","Compare the same observation with each study's own boundary.",
  "For the upper test ~1.75>1.645~, so the observation falls in the rejection region.",
  "For the two-sided test ~|1.75|<1.960~. Only the upper test rejects its null.",
  ["Both tests","Only the two-sided test","Neither test","Only the upper test"]);
ask("Convert to a sample-mean threshold","An upper test uses null mean 50, known normal population standard deviation 6 and 36 independent observations. Use the supplied critical value 1.645. Find the boundary for the sample mean to three decimal places.",
  shift,start(7,1),"51.645","Rearrange the standardisation using the given value.",
  "The standard error is ~6/6=1~.",
  "The boundary is ~50+1.645(1)=51.645~. Larger observations lead to rejection.","precision");
ask("Use both boundaries","A two-sided test has null mean 80 and known standard error 2. Using critical z-values ~\\pm1.96~, give the lower then upper boundary on the sample-mean scale to two decimal places.",
  split,start(4,1),"76.08,83.92","Use the same distance on either side of 80.",
  "The critical distance is ~1.96(2)=3.92~.",
  "The boundaries are ~80-3.92=76.08~ and ~80+3.92=83.92~. Results outside the central interval lead to rejection.","precision");

section("Calculate and interpret a p-value",undefined,10,[16,17,19],
  "A p-value is the probability, under the null model, of obtaining a statistic at least as extreme in the direction or directions specified by the alternative. For standard normal cumulative function ~\\Phi~, use ~\\Phi(z)~ on the left, ~1-\\Phi(z)~ on the right and ~2\\Phi(-|z|)~ for two sides. A small p-value gives evidence against the null. Compare it with the significance level chosen in advance.",
  ["Check a result in the opposite direction","Suppose an upper test gives ~z=-1.2~ and ~\\Phi(-1.2)=0.11507~. Its p-value is ~1-0.11507=0.88493~. This is much greater than 0.05. The observation provides insufficient evidence for an increase. Using the smaller tail would change the question."]);
ask("Evaluate the right side","An upper-tailed standard normal test gives ~z=1.5~. Using ~\\Phi(1.5)=0.933193~, give its p-value to four decimal places.",
  area,start(7,0),"0.0668","The requested area lies above the observed value.",
  "Use ~p=1-\\Phi(1.5)=1-0.933193~.",
  "The result is ~0.066807~, giving 0.0668. It exceeds 0.05.","precision");
ask("Measure a signed lower tail","A lower-tailed standard normal test gives ~z=-2~. Use ~\\Phi(2)=0.9772499~ and find the p-value to four decimal places.",
  area,start(0,2),"0.0228","The small left tail equals its reflected right tail. Only one tail is required.",
  "By symmetry ~\\Phi(-2)=1-\\Phi(2)~.",
  "This is ~0.0227501~ using the supplied level, giving 0.0228.","precision");
ask("Collect both extremes","For a two-sided standard normal test the statistic is −2. Given ~\\Phi(2)=0.9772499~, calculate the p-value to four decimal places.",
  area,start(0,1),"0.0455","Double the unrounded one-tail probability.",
  "The extreme outcomes are ~Z\\le-2~ and ~Z\\ge2~. Their areas agree.",
  "The sum is ~2(1-0.9772499)=0.0455002~, giving 0.0455.","precision");
ask("Keep the full upper region","An upper-tailed normal test gives ~z=-1~ and ~\\Phi(1)=0.841345~. Give the p-value to four decimal places.",
  area,start(2,0),"0.8413","In an upper test the area beyond a negative observation exceeds one half.",
  "The p-value is ~1-\\Phi(-1)=\\Phi(1)~ by symmetry.",
  "Using the supplied area gives 0.8413 to four decimal places.","precision");
ask("Describe what a p-value measures","A test gives ~p=0.032~. Which interpretation uses the correct conditioning assumption?",
  area,start(8,1),"Under the null, the probability of results at least as extreme is 0.032","Read the null model as the starting assumption in the calculation.",
  "The calculation treats the null distribution as given and considers observed or more extreme results in the planned direction or directions.",
  "It does not calculate the probability that the null is true, nor the size of the population effect.",
  ["The probability that the null is true is 0.032","The effect size is 3.2%","Under the null, the probability of results at least as extreme is 0.032","The alternative has probability 0.968"]);

section("Make a decision in context",undefined,12,[21,22,24,26],
  "For these continuous tests use the decision rule ~p\\le\\alpha~ to reject the null. Otherwise report insufficient evidence for the stated alternative. Always identify the population and direction in the final sentence. The size of a p-value alone does not determine the practical importance of a difference.",
  ["Use the planned level","A two-sided test for a change in the mean length of wire gives ~p=0.018~. A planned 1% test would not reject since ~0.018>0.01~. A separate study using a prespecified 5% rule would reject for the same p-value. The data determine the p-value while the chosen rule determines the decision."]);
ask("Compare two evidence thresholds","A two-sided test gives ~z=2.1~ with p-value 0.0357. Which decision is correct at the stated levels?",
  rule,start(5,0),"Reject at 5% only","Compare 0.0357 with 0.05 and 0.01 separately.",
  "At 5% the p-value is smaller than the level, so reject. At 1% it is larger than the level.",
  "The result meets the 5% criterion only. A level should be fixed before the evidence is seen.",
  ["Reject at both levels","Reject at 1% only","Reject at 5% only","Reject at neither level"]);
ask("Conclude about a process","A planned 5% upper test asks whether mean filling time exceeds 50 seconds. It gives ~p=0.08~. Which conclusion is justified?",
  side,start(7,0),"Insufficient evidence that mean time exceeds 50 seconds","The hypothesis is about the population mean and the direction is an increase.",
  "The p-value exceeds 0.05, so the result is outside the planned rejection region.",
  "There is insufficient evidence of an increase above 50 seconds. This does not establish exact equality.",
  ["The mean is exactly 50 seconds","Insufficient evidence that mean time exceeds 50 seconds","Every fill takes at most 50 seconds","The mean is below 50 seconds"]);
ask("Interpret the significance level","In a continuous test with exactly 1% significance, what is the probability of rejecting the null when it is true? Give a decimal.",
  rule,start(6,1),"0.01","Identify the probability of a Type I error under the null.",
  "The critical region is chosen to have total probability ~\\alpha~ when the null holds.",
  "Here ~\\alpha=1/100=0.01~. This is a repeated-sampling error probability under the stated null.");
ask("Count expected false rejections","Two hundred valid tests are each conducted at exactly 5% significance and all their null hypotheses are true. What is the expected number of false rejections?",
  rule,start(4,0),10,"Attach an indicator to each rejection and add its expectation.",
  "Each test contributes an expected ~0.05~ false rejections.",
  "Linearity gives ~200(0.05)=10~. The realised number may differ from ten.");
ask("Reject in the correct direction","A lower test asks whether a machine now uses less than 40 units of energy on average. It gives ~z=-2.4~ with lower critical boundary −2.326. Choose the conclusion.",
  side,start(0,1),"Evidence that the population mean is below 40","Compare the signed values on the lower side.",
  "Since ~-2.4<-2.326~, the result lies in the lower critical region.",
  "Reject the null. There is evidence that the population mean energy use has fallen below 40 units.",
  ["Evidence that the population mean is below 40","The sample proves every use is below 40","Insufficient evidence because z is negative","Evidence that the mean exceeds 40"]);
ask("Find an observation from its critical scale","A normal population has known standard deviation 9. In a sample of 81 independent observations, a two-sided test against mean 30 gives signed ~z=2.3~. Find the observed sample mean.",
  rule,start(6,0),"323/10","Use the standard error to turn the standardised effect into an observed difference.",
  "The standard error is ~9/9=1~. The sample mean lies 2.3 standard errors above 30.",
  "Thus ~\\bar x=30+2.3(1)=32.3~.");
ask("Separate statistical and practical importance","A very large sample gives a statistically significant increase of 0.02 seconds in mean processing time. Which further information is most useful for deciding whether to change the process?",
  shift,start(5,1),"The operational size and cost of a delay that matters","A precise estimate can show evidence for a very small change.",
  "The significance test concerns evidence against a reference mean. It does not by itself measure whether the delay matters operationally.",
  "Compare the estimated size and uncertainty with the delay and cost thresholds relevant to the process.",
  ["The operational size and cost of a delay that matters","Whether the null can be declared impossible","A different tail selected after the result","The sample mean rounded to an integer"]);

section("Audit an entire test",undefined,7,[28,29,30],
  "Use a clear sequence. Define the parameter, state both hypotheses, justify the null distribution, calculate the observed statistic and compare it with an appropriate rule. Finish with a statement about the original claim. Check that a critical-value decision and the matching p-value decision agree.",
  ["Check both methods","A normal population has known standard deviation 4. For ~n=16~ and observed mean 21.8, test ~H_0:\\mu=20~ against ~H_1:\\mu>20~ at 5%. The standard error is 1 and ~z=1.8~. The statistic exceeds 1.645 and the upper p-value is about 0.0359. Both methods give evidence that the population mean exceeds 20."]);
ask("Test a new batch","A random sample of 25 independent readings from a normal population with known standard deviation 10 has mean 64.2. Calculate z for a test against mean 60.",
  rule,start(5,0),"21/10","Use the known standard deviation to obtain the standard error.",
  "The standard error is ~10/5=2~.",
  "Hence ~z=(64.2-60)/2=2.1~.");
ask("Check the two-sided probability","For a two-sided test of a change in a population mean the observed statistic is ~z=2.1~. Use ~\\Phi(2.1)=0.982136~ to give the p-value to four decimal places.",
  rule,start(5,0),"0.0357","Account for both directions and round only after doubling.",
  "The upper probability is ~1-0.982136=0.017864~.",
  "The two-sided probability is ~2(0.017864)=0.035728~, giving 0.0357.","precision");
ask("Return to the batch claim","The planned two-sided test asks whether the population mean differs from 60 at 1% significance. It gives ~z=2.1~, ~p=0.0357~ and critical values ~\\pm2.576~. Select the conclusion.",
  rule,start(5,1),"Insufficient evidence that the population mean differs from 60","Check the observed magnitude and the p-value separately.",
  "The magnitude 2.1 is below 2.576. Consistently, ~0.0357>0.01~.",
  "Do not reject the null. At this level the evidence is insufficient to conclude that the population mean differs from 60.",
  ["The mean has been proved equal to 60","The mean must exceed 60","The mean changed at the 1% level","Insufficient evidence that the population mean differs from 60"]);

export const fsCriticalRegionsDeck=assemble(advancedLessons.find(l=>l.id==="fsCriticalRegions")!,groups,cards,{model:side,seed:start(5,0)},{
  hook:"Two studies observe the same standardised change. Why might a planned test for an increase reject when a planned test for any change does not?",
  objective:"Specify population hypotheses and use a normal null distribution to link tail direction, critical regions, p-values and conclusions.",
  success:"I can choose a test direction before examining results, interpret a p-value and state exactly what the evidence supports.",
  codes:"9231 Further Probability & Statistics · 4.2 Inference · Hypotheses and critical regions",
  homework:"An independent normal sample of 36 items has mean 24.4 g and known population standard deviation 1.8 g. Test whether the mean has fallen below 25 g. State the hypotheses. Calculate z and the lower p-value using Φ(2) = 0.97725. Compare the decisions at 5% and 1% without claiming proof of equality.",
  examples,notes:[
    ["Parameter","Define the population quantity before selecting the hypotheses."],
    ["Direction","Choose the alternative and significance level in advance."],
    ["Critical region","Allocate the total null area to the intended tail or tails."],
    ["Observed result","Measure at least as extreme outcomes under the null."],
    ["Conclusion","Describe the evidence for the specified claim in context."]
  ]
});
