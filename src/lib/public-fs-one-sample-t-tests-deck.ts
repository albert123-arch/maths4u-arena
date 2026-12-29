import {advancedLessons} from "./public-advanced-lessons";
import type {FSOneSampleModel} from "./public-fs-one-sample-t-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSOneSampleModel>();
const shape="fsTShape",table="fsTTable",raw="fsTRaw",lower="fsTLower",both="fsTChange";
const start=(...v:number[])=>[...v,0];

section("Explain the reference curve",undefined,10,[1,2,4],
  "Let ~X_1,\\ldots,X_n~ be an independent random sample from a normal population of unknown variance. To test ~H_0:\\mu=\\mu_0~ use ~T=(\\bar X-\\mu_0)/(S/\\sqrt n)~. The sample variance ~S^2~ divides the sum of squared deviations by ~n-1~. Under the null, T has a Student’s t-distribution with ~\\nu=n-1~ degrees of freedom. The curve is symmetric about zero.",
  ["Why does the divisor matter?","Four independent normal calibration errors are −2, −1, 1 and 2 mm. Their mean is zero. The first three deviations force the last to be 2 because deviations sum to zero. Here ~\\nu=3~ and ~s^2=(4+1+1+4)/3=10/3~. Estimating spread in the denominator gives a heavier-tailed reference curve."]);
ask("Choose the exact reference","A random sample of eight independent normal lifetimes has unknown population variance. A test of their population mean uses the sample standard deviation. Which null law applies to the resulting studentised mean?",
  shape,start(4,0),"t with 7 degrees of freedom","Find the number of free deviations after fitting the mean.",
  "The fitted mean uses one degree of freedom. The variance estimate uses the remaining ~8-1=7~.",
  "Normal sampling with unknown spread gives the exact ~t_7~ null law.",
  ["Standard normal","t with 7 degrees of freedom","t with 8 degrees of freedom","Uniform on the sample range"]);
ask("Track the estimated spread","A technician keeps the sample mean and sample size fixed. A correction doubles the sample standard deviation. The original one-sample statistic was −3. Find the new statistic.",
  shape,start(5,0),"-3/2","Only the denominator changes.",
  "The estimated standard error ~s/\\sqrt n~ doubles, while ~\\bar x-\\mu_0~ stays fixed.",
  "The ratio halves, giving ~-3/2=-1.5~. Its sign stays negative.");
ask("Know when to use z","Nine independent observations come from a normal population with known standard deviation 6. Which quantity is the standard error used in the z-test of the mean?",
  shape,start(2,0),2,"Use the known spread and the square root of nine.",
  "Here ~\\sigma=6~ is available directly. The variance of the mean is ~36/9=4~.",
  "The standard error is ~\\sqrt4=2~. There is no need to estimate the population variance.");
ask("Investigate the tails","In the model set the cut to 2 and compare the normal and t curves for samples of 3 and 31. Which right-tail comparison fits the experiment?",
  shape,start(0,0),"Both t tails are larger, especially for n = 3","Inspect the reported areas as well as the heights.",
  "For ~t_2~ the right tail at 2 is about 0.09175 and for ~t_{30}~ it is about 0.02731. The normal tail is about 0.02275.",
  "Greater uncertainty in the estimate of spread produces a wider tail for the smaller sample.",
  ["The normal tail is largest","The areas agree by symmetry","Both t tails are larger, especially for n = 3","Only the larger sample has a heavier tail"]);
ask("Inspect a small sample","Six independent observations come from a population with a severe right skew. Which claim about the usual one-sample t-test is justified?",
  shape,start(3,1),"Its exact t calibration lacks support","Check the population model as well as independence.",
  "The exact small-sample result for this statistic assumes a normally distributed population.",
  "A severe skew and six readings give no sound reason to rely on that exact reference law. Investigate the model before testing.",
  ["Having five degrees of freedom guarantees normality","Its exact t calibration lacks support","Changing to two tails removes skew","The mean must be zero"]);

section("Translate a test into a table entry",undefined,10,[6,7,9,10],
  "Write ~t_{p,\\nu}~ for the number with ~\\mathrm P(T\\le t_{p,\\nu})=p~ on row ~\\nu~. A single upper tail of size ~\\alpha~ uses column ~1-\\alpha~. Reflect that entry for a lower test. Two tails share the level equally, so their boundaries are ~\\pm t_{1-\\alpha/2,\\nu}~.",
  ["A leak in either direction","An engineer measures 12 normal pressure errors and tests for any nonzero mean at 5%. Row ~12-1=11~ and column ~1-0.025=0.975~ give 2.201. Reject for ~t\\le-2.201~ or ~t\\ge2.201~ using the rounded table boundaries."]);
ask("Enter the table row","An upper test uses nine independent normal observations with unknown population variance. Which degrees-of-freedom row is needed?",
  table,start(4,0),8,"Remove one degree for the mean.",
  "The sum of nine deviations from their mean is fixed at zero.",
  "Eight deviations are free, so use row ~9-1=8~.");
ask("Split ten per cent","A two-sided test uses a 10% significance level with a cumulative t-table. Give the probability heading above the positive critical value.",
  table,start(3,1),"0.95","Share the probability between the two tails.",
  "Each tail contains ~0.10/2=0.05~.",
  "The area to the left of the positive cut is ~1-0.05=0.95~.");
ask("Reflect a critical value","For six observations the table entry on row 5 in column 0.95 is 2.015. Give the signed lower critical value for a one-sided 5% test using this entry.",
  table,start(1,0),"-2.015","The lower boundary lies to the left of zero.",
  "Symmetry puts the same area below the negative of the positive entry.",
  "A 5% lower tail ends at ~-2.015~.");
ask("Distinguish nearby columns","A sample of 11 is used for a two-sided 5% test. Row 10 lists 1.812, 2.228 and 2.764 in columns 0.95, 0.975 and 0.99. Give the positive boundary to three decimal places.",
  table,start(6,1),"2.228","Find the area to the left after assigning 2.5% to the right.",
  "The degrees of freedom are 10. The upper tail occupies 0.025.",
  "Use column ~1-0.025=0.975~ to obtain 2.228.","precision");
ask("Recover the level","A report uses both boundaries ~\\pm 3.250~ on row 9. The positive entry is from column 0.995. Give the total significance level as a percentage, entering only the number.",
  table,start(5,1),1,"First find the area above the positive boundary.",
  "Column 0.995 leaves 0.005 in the upper tail and the same in the lower tail.",
  "The total is ~2(0.005)=0.01~, or 1%.");

section("Build the denominator from data",undefined,11,[11,12,14,15],
  "Calculate ~D=\\sum(x-\\bar x)^2=\\sum x^2-(\\sum x)^2/n~ before dividing by ~n-1~. Then ~s^2=D/(n-1)~ and the estimated standard error of the sample mean is ~s/\\sqrt n~. A supplied unbiased sample variance already includes the degrees-of-freedom correction.",
  ["Five probe readings","For 18, 20, 21, 22 and 24 the mean is 21. Deviations are −3, −1, 0, 1 and 3, so ~D=20~, ~s^2=20/4=5~ and ~s/\\sqrt5=1~. Under a reference mean of 19 the observed statistic is ~t=(21-19)/1=2~ with four degrees of freedom."]);
ask("Calculate the corrected sum","The five masses 38, 40, 41, 42 and 44 have mean 41 g. Find the sum of squared deviations from the sample mean, in square grams.",
  raw,start(6,0),20,"Subtract 41 from each mass before squaring.",
  "The deviations are −3, −1, 0, 1 and 3. Their sum is zero.",
  "Squaring and adding gives ~9+1+0+1+9=20~.");
ask("Estimate from totals","For five readings, ~\\sum x=200~ and ~\\sum x^2=8020~. Calculate the unbiased estimate of population variance.",
  raw,start(4,0),5,"Remove the contribution of the mean before dividing.",
  "The corrected sum of squares is ~8020-200^2/5=20~.",
  "Divide by ~5-1=4~, giving ~s^2=20/4=5~.");
ask("Use a reported variance","A random sample of 16 items gives an unbiased variance estimate of 36 square units. What is the estimated standard error of the sample mean?",
  raw,start(3,0),"3/2","Take the square root of the variance of the mean.",
  "The estimate 36 is already corrected. Its square root gives ~s=6~.",
  "The required error estimate is ~6/\\sqrt{16}=1.5~ units.");
ask("Carry a negative sign","Five independent normal readings have mean 39.5 and corrected sum of squares 20. Test against a reference mean of 40. Give the signed one-sample statistic.",
  raw,start(3,0),"-1/2","Subtract the reference from the sample mean.",
  "Here ~s^2=20/4=5~ and the estimated standard error is ~\\sqrt{5/5}=1~.",
  "The statistic is ~(39.5-40)/1=-0.5~. Its sign indicates a lower observed mean.");
ask("Compress the readings","In the five-reading model choose a mean of 41.5 and halve the deviations to obtain a corrected sum of squares of 5. Test for an increase from 40. Find the statistic.",
  raw,start(7,1),3,"Use the new standard error with the unchanged mean.",
  "The unbiased variance estimate is ~5/4~. Its contribution to the mean is ~(5/4)/5=1/4~, so the standard error is 0.5.",
  "The observed statistic is ~(41.5-40)/0.5=3~. It exceeds the 5% upper cut of 2.132 on row 4.");

section("Conduct a directional test",undefined,10,[16,17,19],
  "Define the population mean in context. Set the direction and level before observing the data. Calculate a signed statistic under the null and compare it with a boundary on the correct side of zero. Give a conclusion about the population claim at the chosen level.",
  ["A faster dispenser","Suppose nine independent normal times have ~\\bar x=29.5~ s and ~s=3~ s. Test ~H_0:\\mu=32~ against ~H_1:\\mu<32~ at 5%. The statistic is ~-2.5~ on row 8. The lower boundary is −1.860. Since ~-2.5<-1.860~, there is evidence of a lower population mean dispensing time."]);
ask("Write the time hypotheses","A manager asks whether the population mean wait has fallen below 32 minutes. Which hypotheses match this investigation? Let μ denote the current mean wait.",
  lower,start(2,0),"H₀: μ = 32, H₁: μ < 32","Base the direction on the manager’s question.",
  "The reference mean is 32. The population mean after the change is the unknown parameter.",
  "A fall corresponds to ~\\mu<32~, so the rejection region belongs in the left tail.",
  ["H₀: μ = 32, H₁: μ > 32","H₀: μ = 30, H₁: μ < 30","H₀: μ = 32, H₁: μ < 32","H₀: μ = 32, H₁: μ ≠ 32"]);
ask("Compare two levels","Nine independent normal waiting times give mean 30 min and sample standard deviation 3 min. Test for a fall from 32. The 5% and 1% lower cuts are −1.860 and −2.896. Which decision follows?",
  lower,start(2,0),"Reject at 5% only","Place the observed statistic on a number line with both cuts.",
  "The estimated standard error is ~3/3=1~ minute, so ~t=-2~.",
  "The statistic is below −1.860 but above −2.896. There is evidence of a decrease at 5% only.",
  ["Reject at both levels","Reject at 1% only","Reject at neither level","Reject at 5% only"]);
ask("Find a boundary for the mean","For a lower test of mean time against 32, take ~n=9~ and observed ~s=3~. Row 8 gives a critical statistic −1.860. With this s, where is the critical sample mean in minutes?",
  lower,start(3,0),"30.14","Undo the division by the estimated standard error.",
  "At the boundary, ~(\\bar x-32)/(3/3)=-1.860~.",
  "Hence ~\\bar x=32-1.860=30.14~ minutes. The boundary depends on the observed s.");
ask("Check the opposite direction","A study prespecifies ~H_1:\\mu>12~. Its signed statistic is −3.1 on 7 degrees of freedom. The upper 5% cut is 1.895. What conclusion is warranted?",
  lower,start(8,0),"Insufficient evidence of an increase","Keep the planned alternative.",
  "A statistic of −3.1 lies on the opposite side of zero from the upper rejection region.",
  "It cannot support the proposed increase at this level. Switching direction after seeing it would change the test.",
  ["Proven equality","Evidence of an increase","Insufficient evidence of an increase","Reject using the absolute value"]);
ask("Use a lower probability","A sample of nine independent normal times gives ~t=-1.5~ for a planned lower test. For row 8, ~\\mathrm P(T\\le1.5)=0.913998~ approximately. Give the p-value to four decimal places.",
  lower,start(3,0),"0.0860","Reflect the distribution about zero.",
  "The lower area at −1.5 equals the upper area at 1.5.",
  "The area is approximately ~1-0.913998=0.086002~, giving 0.0860.","precision");

section("Investigate a shift in either direction",undefined,12,[21,22,24,26],
  "Use a two-sided alternative for a change in the mean. Compare ~|t|~ with the positive critical value using half the level in each tail. Alternatively double the upper area beyond ~|t|~ to obtain the two-sided p-value. Keep the original sign when describing the observed difference.",
  ["A scale drifts","A sample of 16 independent normal readings has mean 98.75 g and sample standard deviation 2 g. Test the population mean against 100 g in either direction at 5%. The statistic is ~-1.25/0.5=-2.5~ on 15 degrees of freedom. As ~2.5>2.131~, there is evidence the mean differs from 100 g."]);
ask("Identify the pair of cuts","Nine independent normal masses are used to test for any departure from 100 g at 5%. On row 8 the entries for columns 0.95 and 0.975 are 1.860 and 2.306. Enter the lower and upper boundaries in that order.",
  both,start(6,0),["-2.306","2.306"],"The total level is divided between the ends.",
  "The right-tail area is 0.025, so select 2.306.",
  "Symmetry gives the ordered boundaries ~-2.306,2.306~.","ordered");
ask("Compare planned designs","Two independent studies test a normal fill mean against 100 g in either direction at 5%. Each has mean 101.5 g and sample standard deviation 2 g. For n = 9 and n = 16 the positive cuts are 2.306 and 2.131. Which studies reject?",
  both,start(7,0),"Only the study with 16 fills","Calculate both standard errors before comparing the statistics.",
  "Nine fills give ~t=1.5/(2/3)=2.25~. Sixteen give ~t=1.5/(2/4)=3~.",
  "Only 3 exceeds its critical value. A larger sample also has a slightly smaller positive cut.",
  ["Both studies","Only the study with 16 fills","Only the study with 9 fills","Neither study"]);
ask("Double an observed tail","For a two-sided test an observed statistic of −2.1 on row 8 has lower-tail area approximately 0.0345. Using this area, find the p-value.",
  both,start(1,0),"0.0690","Count the reflected upper area as well.",
  "A value at least as far from zero can occur in either direction.",
  "The two-sided p-value is approximately ~2(0.0345)=0.0690~.");
ask("Use totals for the full test","Sixteen independent normal fills have total mass 1576 g and sum of squared masses 155296 square grams. For a test against 100 g, find the signed statistic.",
  both,start(1,1),-3,"Compute the mean and corrected sum before division by 15.",
  "The mean is 98.5. The corrected sum is ~155296-1576^2/16=60~, giving ~s^2=4~.",
  "The estimated standard error is ~2/4=0.5~, giving ~t=(98.5-100)/0.5=-3~.");
ask("Separate a decision from a proof","A two-tailed test at 5% gives a p-value of 0.064. What should the report say about the target mean of 100 g?",
  both,start(6,1),"Insufficient evidence that the mean differs from 100 g","Compare the probability with 0.05.",
  "The p-value exceeds 0.05, so the result lies outside the rejection region.",
  "The data do not establish a departure at this level. Other nearby population means may still be plausible.",
  ["There is a 6.4% chance the target is true","The population mean equals exactly 100 g","Insufficient evidence that the mean differs from 100 g","The process is certainly stable"]);
ask("Spot an unsuitable substitution","A two-sided 5% test from five independent normal observations has unknown population variance and ~t=2.3~. The normal boundary is 1.960 and the row 4 t boundary is 2.776. Which analysis is valid?",
  table,start(0,1),"Use 2.776 and do not reject","Choose the reference before interpreting the distance.",
  "Estimating the population spread in a small normal sample leads to row ~5-1=4~.",
  "The absolute statistic 2.3 is below 2.776. The normal boundary would give the wrong decision here.",
  ["Use 1.960 and reject","Use 2.776 and do not reject","Use the smaller entry on either table","Reject because t is positive"]);
ask("Recognise repeated observations","A technician measures the same single bottle 16 times and applies a one-sample test about the mean fill of all bottles. What is the principal problem?",
  both,start(5,1),"The sample does not represent variation among bottles","Identify the units the population claim concerns.",
  "Repeated readings may describe the measuring device and the one bottle.",
  "They cannot supply 16 independent random bottles. Collect measurements from a random sample of distinct bottles.",
  ["A t-test requires an odd sample size","The mean fill must be zero","Using grams prevents inference","The sample does not represent variation among bottles"]);

section("Report a complete one-sample investigation",undefined,7,[28,29,30],
  "Check independence and normality, name the parameter and choose the tail. Show your estimate of spread, standard error, statistic, degrees of freedom and critical value. Finish with evidence about the stated population mean at the stated level.",
  ["A warmer chamber","Eight independent normal readings average 17.2°C with unbiased variance estimate 2.88. Test for an increase above 16°C at 5%. For ~H_0:\\mu=16~ and ~H_1:\\mu>16~, the estimated standard error is ~\\sqrt{2.88/8}=0.6~. Thus ~t=2>1.895~ on row 7. There is evidence of a warmer mean."]);
ask("Exit · prepare the data","A maker tests for a fall from a mean life of 40 hours. Five independent normal lifetimes are 35, 37, 38, 39 and 41 hours. Give the sample mean and unbiased variance estimate in that order.",
  raw,start(0,0),[38,5],"Use the mean of these lifetimes as the centre of the deviations.",
  "The total is 190 and the mean is ~190/5=38~ hours.",
  "The squared deviations total 20, so the unbiased variance estimate is ~20/4=5~ square hours.","ordered");
ask("Exit · compute the signed statistic","For a test of ~H_0:\\mu=40~ against ~H_1:\\mu<40~, five independent normal lifetimes have mean 38 hours and unbiased variance estimate 5. Find the statistic.",
  raw,start(0,0),-2,"Use the root of the estimated variance of the mean.",
  "The estimated variance of the mean is ~5/5=1~. Its square root is 1 hour.",
  "Thus ~t=(38-40)/1=-2~. This result uses four degrees of freedom.");
ask("Exit · weigh the evidence","A planned 5% lower test for a fall from 40 hours yields ~t=-2~ on 4 degrees of freedom. The table gives 2.132 in column 0.95. What do these data support?",
  table,start(0,0),"Insufficient evidence of a fall at 5%","Reflect the positive table entry and compare on the signed scale.",
  "The lower rejection region begins at −2.132 and extends left. The statistic −2 lies to its right.",
  "Do not reject the null. The sample mean is lower, but the evidence is insufficient to conclude that the population mean has fallen at 5%.",
  ["A fall is established at 5%","The mean is proven to be 40 hours","Insufficient evidence of a fall at 5%","A fall is established at 1%"]);

export const fsOneSampleDeck=assemble(advancedLessons.find(l=>l.id==="fsOneSample")!,groups,cards,{model:shape,seed:start(0,0)},{
  hook:"A result two estimated standard errors from the target sounds unusual. Why could a test based on five measurements still fail to reject?",
  objective:"Choose and carry out a one-sample t-test with unknown population variance, including a correct cumulative table lookup.",
  success:"I can justify the reference law, reconstruct the sample variance, use the correct tail and report the evidence in context.",
  codes:"9231 Further Probability & Statistics · 4.2 Inference · One-sample t-tests",
  homework:"Nine independently sampled normal cable strengths have total 459 N and corrected sum of squares 18 square newtons. Find the standard error estimate. Test for an increase above 50 N at 5% using the upper cut 1.860. Explain how the decision changes for a planned two-sided test with positive cut 2.306.",
  examples,notes:[
    ["Assumptions","Check a random independent sample and normal population for the exact small-sample law."],
    ["Spread","Divide the corrected sum of squares by n minus one."],
    ["Table","Use n minus one degrees of freedom and the cumulative column."],
    ["Direction","Reflect a lower boundary or share the level across both tails."],
    ["Report","Give the statistic and decision, then explain the evidence in context."]
  ]
});
