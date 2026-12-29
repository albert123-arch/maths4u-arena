import {advancedLessons} from "./public-advanced-lessons";
import type {FSPairedTModel} from "./public-fs-paired-t-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSPairedTModel>();
const pairs="fsPairedObservations",strip="fsDifferenceStrip",cross="fsCrossProducts",direction="fsPairedDirection",target="fsPairedTarget";
const start=(...v:number[])=>[...v,0];

section("Decide what counts as an observation",undefined,10,[1,2,4],
  "Two measurements on the same person, or one measurement on each member of a deliberately matched pair, belong together. Keep their identities. Define one signed difference D per pair before doing any arithmetic. For an exact paired t-test the pairs are independently sampled and the population of differences is normal. The two measurements within a pair may be strongly related.",
  ["A reading test","Three pupils score 10, 13 and 8 before a reading programme and 12, 12 and 11 afterwards in the same order. Define ~D=Y-X~ with Y the after score. The changes are 2, −1 and 3 points. There are three independent units if the pupils are independently sampled. A rise in the mean corresponds to ~\\mu_D>0~."]);
ask("Recognise a paired design","Which investigation naturally supplies paired observations for a comparison of two teaching methods?",
  pairs,start(1,0),"The same pupils try both methods in randomised order","Find a genuine link between each pair of measurements.",
  "A pupil’s two scores share individual characteristics and belong together.",
  "Randomising order helps control order effects. Each pupil supplies one difference.",
  ["Two independent random classes of equal size","The same pupils try both methods in randomised order","Two unrelated lists sorted by score","Two separate annual surveys of different pupils"]);
ask("Read a point below the diagonal","On the before–after plot the sixth pupil scored 15 before and 13 afterwards. For after minus before, find the signed difference.",
  pairs,start(6,0),-2,"Take the vertical value minus the horizontal value.",
  "Here ~X=15~ and ~Y=13~. The point lies below the line ~Y=X~.",
  "So ~D=13-15=-2~. Using the absolute difference would remove the direction of change.");
ask("Count independent units","Nine randomly selected pupils each take two tests. Two pupils have unchanged scores. How many signed differences enter the paired t calculation?",
  pairs,start(4,0),9,"A zero is still an observed change.",
  "Each of the nine pupils supplies one change, including the two changes equal to zero.",
  "The sample size is 9. The corresponding t law has eight degrees of freedom.");
ask("State the normality assumption","A study uses a small random sample of independent pairs. Which population quantity must be normally distributed for the exact paired t calculation?",
  pairs,start(7,0),"The signed differences","Identify the variable in the one-sample test.",
  "The analysis replaces each pair by one difference and standardises their sample mean.",
  "The normal model is required for D. Equal marginal variances of before and after scores are unnecessary.",
  ["The squared changes","The pair labels","The signed differences","Only the after scores"]);
ask("Explain why rows matter","A spreadsheet sorts only the after column before differences are calculated. Which feature of the study has been lost?",
  pairs,start(5,0),"The link between each pupil and their two scores","Think about the meaning of one row.",
  "Sorting one column independently usually puts one pupil’s before score beside someone else’s after score.",
  "The separate means remain unchanged, but the pairing and the variability of the differences may be wrong.",
  ["The mean before score","The link between each pupil and their two scores","The number of rows","The sum of after scores"]);

section("Reduce to a one-sample calculation",undefined,10,[6,7,9,10],
  "For n pairs calculate ~\\bar d=\\sum d/n~ and ~s_D^2=(\\sum d^2-(\\sum d)^2/n)/(n-1)~. Estimate the standard error by ~s_D/\\sqrt n~. Use ~n-1~ degrees of freedom. Squaring the individual differences and squaring their sum are different operations.",
  ["Include a zero","Five signed changes are −2, 0, 1, 2 and 4. Their sum is 5 and the sum of their squares is 25. Thus ~\\bar d=1~, ~s_D^2=(25-5^2/5)/4=5~ and the estimated standard error is ~\\sqrt{5/5}=1~."]);
ask("Keep the signs","Five paired gains are −1, 1, 2, 3 and 5 points. Find the sample mean gain.",
  strip,start(6,0),2,"Add gains and losses algebraically.",
  "The positive changes total 11. Including the negative change gives ~\\sum d=10~.",
  "The mean is ~10/5=2~ points.");
ask("Recover the sample variance","Five signed differences have total 10 and sum of squares 40. Estimate the variance of the differences without bias.",
  strip,start(6,0),5,"Subtract the correction for the sample mean.",
  "The corrected sum of squares is ~40-10^2/5=20~.",
  "The mean difference has been fitted, so divide by ~5-1=4~. The estimate is ~20/4=5~.");
ask("Identify the error estimate","A study has 16 complete pairs. The unbiased variance estimate of their differences is 9. Find the estimated standard error of the mean difference.",
  strip,start(3,0),"3/4","Use the number of complete pairs as the sample size.",
  "The sample standard deviation of the differences is ~\\sqrt9=3~.",
  "The standard error estimate is ~3/\\sqrt{16}=3/4~.");
ask("Double the deviations","A set of five differences has mean 2 and sample variance 5. Each deviation from 2 is doubled. What is the new sample variance?",
  strip,start(6,1),20,"Each squared deviation gains a factor of four.",
  "Doubling every deviation preserves their zero sum. The fitted mean remains 2.",
  "The corrected sum of squares is multiplied by four and the divisor stays 4. Hence the new variance estimate is ~4(5)=20~.");
ask("Check the denominator","An experiment records both eyes of each of 13 independent participants, one eye under each treatment. What is the t reference row for the paired comparison?",
  strip,start(5,0),12,"One participant supplies one difference.",
  "There are 13 independent differences. Estimating their common mean uses one degree of freedom.",
  "The reference row is ~13-1=12~. Twenty-six eye readings do not give 26 independent changes.");

section("Rebuild differences from joint totals",undefined,11,[11,12,14,15],
  "For paired columns X and Y with ~D=Y-X~, use ~\\sum d=\\sum y-\\sum x~ and ~\\sum d^2=\\sum y^2+\\sum x^2-2\\sum xy~. The product xy must come from the same pair. Column totals alone determine the mean change but generally cannot determine its standard error.",
  ["Three paired readings","For X = 1, 3, 5 and Y = 2, 5, 4 the cross products sum to ~2+15+20=37~. The sums of squares are 35 and 45. Therefore ~\\sum d^2=35+45-2(37)=6~. Direct differences 1, 2 and −1 give the same result."]);
ask("Form a cross-product total","The original scores are 10, 12, 14, 16 and 18. Their respective follow-up scores are 9, 13, 16, 19 and 23. Find the sum of the five within-pair products.",
  cross,start(4,0),1188,"Multiply along each row before adding.",
  "The products are 90, 156, 224, 304 and 414.",
  "Their sum is 1188. The product of the two column totals would include unrelated pairs.");
ask("Recover two summaries","Five pairs have ~\\sum x=70~, ~\\sum y=80~, ~\\sum x^2=1020~, ~\\sum y^2=1396~ and ~\\sum xy=1188~. For Y minus X, give the sum of differences and the sum of squared differences in that order.",
  cross,start(4,0),[10,40],"Apply both identities and check the sign.",
  "The signed total is ~80-70=10~.",
  "The squared differences sum to ~1396+1020-2(1188)=40~.","ordered");
ask("Recover a missing product sum","Two columns have sums of squares 1020 and 1396. The five squared differences total 312. Find the cross-product total for this matching.",
  cross,start(4,1),1052,"Rearrange the identity before substituting.",
  "Write ~2\\sum xy=\\sum x^2+\\sum y^2-\\sum d^2~.",
  "Hence ~\\sum xy=(1020+1396-312)/2=1052~.");
ask("Quantify damage from a broken match","Reversing one column leaves the total of the five differences at 10 but changes their sum of squares to 312. Calculate the sample variance of these altered differences.",
  cross,start(4,1),73,"The correction term remains unchanged.",
  "The altered corrected sum of squares is ~312-10^2/5=292~.",
  "Dividing by 4 gives 73. This describes the incorrectly matched list. Restore the original pairs before making an inference.");
ask("Ask for the missing information","Only the sample size, column totals and two separate sums of squares survive from a paired study. Which extra summary is sufficient to calculate the standard error of the mean difference?",
  cross,start(4,0),"Sum of products from the original pairs","Find the missing term in the square of Y minus X.",
  "The separate totals give the mean difference. The separate sums of squares supply two terms in the expansion.",
  "The within-pair cross-product sum supplies the remaining term and determines the variance estimate.",
  ["The largest before score","The product of the two means","The number of positive scores","Sum of products from the original pairs"]);

section("Test a directional change",undefined,10,[16,17,19],
  "Test ~H_0:\\mu_D=d_0~ with ~t=(\\bar d-d_0)/(s_D/\\sqrt n)~. Compare with the t boundary for the planned direction. Reversing every difference requires reversing the alternative and negating the target. The standard error and the strength of the evidence remain unchanged.",
  ["Time saved in a workshop","Nine independent operators have normally distributed time changes, after minus before. For a reduction, use ~H_1:\\mu_D<0~. With mean −2.25 s and sample standard deviation 3 s, ~t=-2.25~. Row 8 gives a 5% lower cut of −1.860. There is evidence of a lower mean time."]);
ask("Choose a lower alternative","Each operator is timed twice. Let D be the new time minus the old time. Which alternative should be planned for a reduction in population mean time?",
  direction,start(1,0),"Mean difference below zero","Translate a shorter new time into an inequality.",
  "For a reduction the new time is smaller on average than the old time.",
  "With new minus old, this corresponds to ~H_1:\\mu_D<0~.",
  ["Mean difference above zero","Mean difference below zero","Mean difference exactly zero","Positive variance"]);
ask("Calculate a paired statistic","Nine complete pairs have mean change −1.5 s and sample standard deviation of changes 3 s. Calculate t for a null mean change of zero.",
  direction,start(3,0),"-3/2","Find the estimated standard error of a mean of nine changes.",
  "The standard error is ~3/\\sqrt9=1~ second.",
  "The statistic is ~(-1.5-0)/1=-1.5~ with eight degrees of freedom.");
ask("Flip the convention","With after minus before the observed statistic is −2.25 for a test of zero mean change. Use before minus after throughout. Find the new statistic.",
  direction,start(1,1),"9/4","Reverse the sign of every change.",
  "The sample mean changes sign. The squared deviations and standard error stay the same.",
  "The new statistic is ~-(-2.25)=2.25~. The equivalent test uses the upper tail.");
ask("Preserve the conclusion","For nine independent normal changes a lower test gives ~t=-2.25~ with lower probability 0.02728. Re-express the same study using savings, before minus after. Which p-value now applies for a positive mean saving?",
  direction,start(1,1),"0.02728","Reflect both the statistic and the tail.",
  "The savings statistic is +2.25. The planned alternative is now positive.",
  "The upper area at +2.25 equals the lower area at −2.25 by symmetry, giving 0.02728.");
ask("Change the scientific question","A study prespecifies any change in mean time. The observed statistic is −2.25 with lower-tail area 0.02728. Calculate its two-sided p-value using the given area.",
  direction,start(1,0),"0.05456","Two tails are required for a change in either direction.",
  "The upper tail beyond +2.25 has the same area as the observed lower tail.",
  "The total is ~2(0.02728)=0.05456~. This does not meet a 5% two-sided threshold.");

section("Assess a target and question the design",undefined,12,[21,22,24,26],
  "Improvement may have to exceed a practical target. State this target in the same units and subtraction order as the differences. Use a paired procedure only when each pair has a meaningful link. Check that the differences across units are independent and that the small-sample normal model is reasonable.",
  ["More than one point","Five independent pairs give normally distributed gains with mean 3.5 and sample variance 5. To test ~H_0:\\mu_D=1~ against ~H_1:\\mu_D>1~, use ~t=(3.5-1)/1=2.5~. The 5% upper entry on row 4 is 2.132. There is evidence that the population mean gain exceeds one point."]);
ask("Subtract an improvement target","Five independent paired gains have mean 3 and sample variance 5. For a test that the mean gain exceeds 1, calculate the statistic at the boundary.",
  target,start(6,1),2,"Use a one-point reference rather than a zero reference.",
  "The estimated standard error is ~\\sqrt{5/5}=1~ point.",
  "At ~\\mu_D=1~ the statistic is ~(3-1)/1=2~.");
ask("Distinguish two conclusions","Five normal gains have mean 3 and estimated standard error 1. The one-sided 5% critical value is 2.132. Which planned claim has sufficient evidence?",
  target,start(6,0),"A mean gain above zero only","Compare the excess above each target with the same boundary.",
  "Testing against zero gives 3. Testing against one gives 2.",
  "Only 3 exceeds 2.132. Evidence of a positive mean gain does not guarantee evidence above the one-point target.",
  ["A mean gain above one but not above zero","A mean gain above zero only","Both claims","Neither claim"]);
ask("Transfer a boundary to the gain scale","For a right-tailed test against a target gain of 1, the observed standard error is 1 and the positive critical entry is 2.132. At what mean gain does the statistic reach this rounded boundary?",
  target,start(7,1),"3.132","Undo standardisation to find the gain.",
  "At the boundary ~(\\bar d-1)/1=2.132~.",
  "Adding the target gives ~\\bar d=3.132~ points.");
ask("Respond to a missing measurement","A participant’s after score is missing in a paired study. What is appropriate when preparing the paired differences?",
  pairs,start(4,0),"Use complete pairs and consider why the score is missing","A missing change and a measured zero change have different meanings.",
  "A paired change requires both observations on the same participant. A blank after score supplies no observed difference.",
  "Use genuine complete pairs for the calculation and assess whether the missing measurement could bias the inference.",
  ["Record a zero change automatically","Use complete pairs and consider why the score is missing","Borrow the next person’s score","Always use twice the original sample size"]);
ask("Detect zero estimated spread","Every one of five measured changes equals exactly 2. What happens to the usual paired statistic for a zero null mean?",
  strip,start(6,2),"Its denominator is zero","Examine the deviations of the changes about their own mean.",
  "All five deviations from 2 are zero, so the sample variance and estimated standard error vanish.",
  "Division by zero makes the usual t statistic undefined. Check measurement resolution and modelling assumptions before drawing conclusions.",
  ["It equals 2","It equals zero","Its denominator is zero","It has ten degrees of freedom"]);
ask("Check independence across pairs","Three pupils each perform six repeated before–after runs. Why is an ordinary paired t-test using all 18 changes as independent observations questionable?",
  pairs,start(3,0),"Changes within a pupil may be correlated","Identify the repeated sampling unit.",
  "Every run from one pupil shares that pupil’s characteristics, and later runs may be affected by earlier practice.",
  "The 18 differences need not be independent. The repeated measurements require a design-aware analysis.",
  ["There are too many scores to subtract","Changes within a pupil may be correlated","The two columns must have equal variance","Every paired test requires an even number of pupils"]);
ask("Limit a causal conclusion","A single group improves after a course. A paired test finds a significant positive mean change. No comparison group was used. Which interpretation is defensible?",
  target,start(7,0),"There is evidence of a mean gain, but other causes remain possible","Separate the measured change from its cause.",
  "The test concerns the population mean change under the sampling model.",
  "Practice effects, time or other influences could explain a change. The design alone does not establish that the course caused it.",
  ["Every pupil improved","The course certainly caused the entire gain","There is evidence of a mean gain, but other causes remain possible","The gain must be exactly one point"]);

section("Audit an investigation from paired summaries",undefined,7,[28,29,30],
  "Define the difference in words and symbols. Use paired totals or calculate the differences directly. Show the variance correction, standard error, signed statistic, reference row and decision. State the evidence in context without extending it beyond the design.",
  ["A quicker scan","Five independent normal differences, new minus old scanning time, have total −15 and sum of squares 65. Thus ~\\bar d=-3~, ~s_D^2=(65-225/5)/4=5~ and ~t=-3~ against zero. Row 4 gives the 5% lower boundary −2.132. There is evidence that mean scan time fell."]);
ask("Exit · reconstruct the changes","Nine paired timings have totals 180 before and 162 after. The two sums of squares are 3700 and 3004. The sum of products is 3298. For after minus before give the total change and sum of squared changes in that order.",
  direction,start(2,0),[-18,108],"Expand the squared differences using both columns.",
  "The total change is ~162-180=-18~ seconds.",
  "The sum of squares is ~3700+3004-2(3298)=108~ square seconds.","ordered");
ask("Exit · standardise the change","Nine complete pairs give ~\\sum d=-18~ and ~\\sum d^2=108~. Find the paired test statistic for a null mean difference of zero.",
  direction,start(2,0),-2,"Use eight degrees of freedom for the variance estimate.",
  "The mean is −2. The sample variance is ~(108-324/9)/8=9~, so the estimated standard error is ~3/3=1~.",
  "The statistic is ~(-2-0)/1=-2~.");
ask("Exit · give a conclusion","Nine independently sampled pairs have normally distributed time changes, after minus before. The planned test is for faster completion. The statistic is −2 and the row 8 upper 5% entry is 1.860. What is the conclusion?",
  direction,start(2,0),"Evidence that the population mean completion time fell","Choose a negative boundary for a reduction.",
  "The hypotheses are ~H_0:\\mu_D=0~ and ~H_1:\\mu_D<0~. The reflected boundary is −1.860.",
  "Since ~-2<-1.860~, reject at 5%. There is evidence of a reduction in the population mean completion time.",
  ["The mean time must be unchanged","Every completion time fell","Insufficient evidence because the upper cut is positive","Evidence that the population mean completion time fell"]);

export const fsPairedTDeck=assemble(advancedLessons.find(l=>l.id==="fsPairedT")!,groups,cards,{model:pairs,seed:start(1,0)},{
  hook:"Two spreadsheets contain exactly the same scores. Could sorting one column change the result of a paired test?",
  objective:"Use genuine pairs to test a mean change, reconstruct its sample variance from joint summaries and interpret a nonzero target.",
  success:"I can explain what is paired, handle negative and zero changes, and keep the tail consistent with my sign convention.",
  codes:"9231 Further Probability & Statistics · 4.2 Inference · Paired t-tests",
  homework:"Six independently sampled pairs give normal gains of 0, 1, 1, 3, 3 and 4 points. Find the mean and unbiased variance estimate. Test for a positive mean gain at 5% using 2.015 on row 5. Then test for a mean gain greater than one point using the same critical entry.",
  examples,notes:[
    ["Design","Keep the two measurements from each unit together."],
    ["Sign","Define the direction of subtraction before interpreting a gain."],
    ["Variation","Estimate spread from the differences, including observed zeros."],
    ["Summaries","Use the within-pair cross products to reconstruct squared differences."],
    ["Decision","Use the number of independent pairs minus one for the table row."]
  ]
});
