import {advancedLessons} from "./public-advanced-lessons";
import type {FSMomentsModel} from "./public-fs-expectations-and-variances-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSMomentsModel>();
const weight="fsMeanArea",loss="fsLossMinimum",spread="fsNonlinearSpread",split="fsBranchMean",root="fsRootMoment";
const start=(...v:number[])=>[...v,0];

section("Choose the weight in the integral",undefined,10,[1,2,4],
  "A thin strip about x has probability approximately ~f(x)\\,\\Delta x~. Its contribution to the average of ~g(X)~ is approximately ~g(x)f(x)\\,\\Delta x~. Adding and taking the limit gives ~\\mathrm E[g(X)]=\\int g(x)f(x)\\,dx~ over the whole support, when the expectation exists. The mean uses weight x and the second moment uses ~x^2~.",
  ["Read two moments from one density","For ~f(x)=3x^2~ on ~[0,1]~ and zero elsewhere, ~\\mathrm E(X)=\\int_0^1 3x^3\\,dx=3/4~. Squaring the value before weighting gives ~\\mathrm E(X^2)=\\int_0^1 3x^4\\,dx=3/5~. The square of the mean is only ~9/16~."]);
ask("Weight a rising density","The PDF is ~2x~ for ~0\\le x\\le1~ and zero elsewhere. Find ~\\mathrm E(X)~.",
  weight,start(8,0),"2/3","Multiply the PDF by x before integrating.",
  "The mean is ~\\int_0^1 x(2x)\\,dx=\\int_0^1 2x^2\\,dx~.",
  "The primitive gives ~[2x^3/3]_0^1=2/3~.");
ask("Take a second moment","The density of X is ~2x~ on ~[0,1]~ and zero elsewhere. Find ~\\mathrm E(X^2)~.",
  weight,start(8,1),"1/2","The weight is the square of the observed value.",
  "Compute ~\\int_0^1 x^2(2x)\\,dx=[x^4/2]_0^1~.",
  "The result is ~1/2~. Squaring the mean instead would give ~4/9~.");
ask("Calculate a partial contribution","For density ~2x~ on ~[0,1]~ and zero elsewhere, how much do observations below ~1/2~ contribute to the overall mean? Give the weighted integral without conditioning.",
  weight,start(4,0),"1/12","Stop the integral at one half. There is no new denominator.",
  "The requested contribution is ~\\int_0^{1/2}2x^2\\,dx~.",
  "This equals ~\\tfrac23(1/2)^3=1/12~. Dividing by the probability below one half would answer a different question.");
ask("Measure variance through moments","X has PDF ~2x~ on ~[0,1]~, zero elsewhere. Find ~\\operatorname{Var}(X)~.",
  weight,start(8,1),"1/18","Calculate the second moment and subtract the square of the first.",
  "Here ~\\mathrm E(X)=\\int_0^1 2x^2\\,dx=2/3~ and ~\\mathrm E(X^2)=\\int_0^1 2x^3\\,dx=1/2~.",
  "Thus ~\\operatorname{Var}(X)=1/2-(2/3)^2=1/18~.");
ask("Find a higher moment","X has density ~2x~ on ~[0,1]~ and zero elsewhere. Calculate ~\\mathrm E(X^5)~.",
  weight,start(6,1),"2/7","Multiply the fifth power by the original PDF once.",
  "The weighted integrand is ~x^5(2x)=2x^6~.",
  "Integration gives ~[2x^7/7]_0^1=2/7~.");

section("Find the best fixed prediction",undefined,10,[6,7,9,10],
  "Write ~\\mu=\\mathrm E(X)~. Expanding and using linearity gives ~\\mathrm E[(X-a)^2]=\\mathrm E(X^2)-2a\\mu+a^2=\\operatorname{Var}(X)+(a-\\mu)^2~. The best constant a for squared error is the mean. The smallest possible expected squared error is the variance.",
  ["Set a target against a uniform spread","X is uniform on ~[0,2]~. Its mean is 1 and ~\\mathrm E(X^2)=\\int_0^2 x^2/2\\,dx=4/3~. Hence ~\\mathrm E[(X-a)^2]=1/3+(a-1)^2~. Predicting 1 gives error expectation ~1/3~, whereas predicting 1.5 gives ~7/12~."]);
ask("Set a central reading","A reading X is uniform on ~[0,1]~. Which constant a minimises ~\\mathrm E[(X-a)^2]~?",
  loss,start(3,0),"1/2","Try moving the centre and identify which part of the error can be zero.",
  "Expanding and integrating gives ~1/3-a+a^2~.",
  "Rearrange as ~1/12+(a-1/2)^2~. The square vanishes when ~a=1/2~.");
ask("Measure the best possible error","For an observation uniform on ~[0,1]~, find the minimum of ~\\mathrm E[(X-a)^2]~ over all real a.",
  loss,start(6,0),"1/12","Distinguish the minimising setting from the error at that setting.",
  "The mean is ~1/2~ and the second moment is ~\\int_0^1 x^2\\,dx=1/3~.",
  "The minimum equals the variance ~1/3-1/4=1/12~.");
ask("Change the weighting","A sensor has density ~2x~ on ~[0,1]~ and zero elsewhere. Find the constant prediction that minimises its expected squared error.",
  loss,start(6,1),"2/3","The midpoint ignores the extra density at the right.",
  "The expected squared error is smallest at the mean.",
  "Here the mean is ~\\int_0^1 2x^2\\,dx=2/3~. This is the optimal prediction.");
ask("Pay for an off-centre prediction","A reading has mean ~2/3~ and variance ~1/18~. What is ~\\mathrm E[(X-1/2)^2]~?",
  loss,start(6,1),"1/12","Add the squared distance from the mean to the variance.",
  "The displacement is ~2/3-1/2=1/6~, with square ~1/36~.",
  "The total is ~1/18+1/36=1/12~.");
ask("Measure a penalty increase","The mean of X is 5 and its variance is 9. By how much does the expected squared error increase when the prediction moves from 5 to 7?",
  loss,start(9,0),4,"The variance appears in both expected losses and cancels.",
  "At 5 the expected error is 9. At 7 it is ~9+(7-5)^2=13~.",
  "The increase is ~13-9=4~ squared units.");

section("Square the whole output",undefined,11,[11,12,14,15],
  "For ~Y=g(X)~, calculate ~\\mathrm E(Y)~ with weight ~g(x)~ and ~\\mathrm E(Y^2)~ with weight ~[g(x)]^2~. Subtract ~[\\mathrm E(Y)]^2~ from the second moment. An added constant shifts the mean. A multiplier a scales the variance by ~a^2~. These calculations can use the original density of X throughout.",
  ["Subtract a square from one","For density ~3x^2~ on ~[0,1]~ and zero elsewhere, write ~Y=1-X^2~. Then ~\\mathrm E(Y)=1-3/5=2/5~. Integrating ~(1-x^2)^2(3x^2)~ gives ~\\mathrm E(Y^2)=1-6/5+3/7=8/35~. Hence ~\\operatorname{Var}(Y)=8/35-4/25=12/175~."]);
ask("Choose the second weight","For ~Y=-2X^2~, which expression multiplies ~f(x)~ when calculating ~\\mathrm E(Y^2)~?",
  spread,start(0,1),"4x⁴","Square both the coefficient and the power of x.",
  "Start with the output ~g(x)=-2x^2~.",
  "The second-moment weight is ~(-2x^2)^2=4x^4~. The PDF appears just once.",
  ["−2x⁴","4x²","4x⁴","−4x⁴"]);
ask("Find the expected signed output","X has PDF ~2x~ on ~[0,1]~ and zero elsewhere. Find ~\\mathrm E(-2X^2)~.",
  spread,start(0,0),-1,"An expected output may be negative even with a valid PDF.",
  "The integral is ~\\int_0^1(-2x^2)(2x)\\,dx~.",
  "This equals ~[-x^4]_0^1=-1~. The weight carries the minus sign.");
ask("Calculate the second output moment","X has density ~2x~ on ~[0,1]~ and zero elsewhere. For ~Y=-2X^2~, find ~\\mathrm E(Y^2)~.",
  spread,start(0,1),"4/3","The squared output contributes a fourth power of x.",
  "Use ~\\int_0^1 4x^4(2x)\\,dx=\\int_0^1 8x^5\\,dx~.",
  "The result is ~8/6=4/3~. The sign has disappeared after squaring.");
ask("Calculate the spread of a square","Let ~Y=X^2~ for density ~2x~ on ~[0,1]~ and zero elsewhere. Find ~\\operatorname{Var}(Y)~.",
  spread,start(6,1),"1/12","Use the fourth moment of X and the square of its second moment.",
  "We have ~\\mathrm E(Y)=\\int_0^1 2x^3\\,dx=1/2~ and ~\\mathrm E(Y^2)=\\int_0^1 2x^5\\,dx=1/3~.",
  "The variance is ~1/3-(1/2)^2=1/12~.");
ask("Include an offset and a negative multiplier","Suppose ~\\mathrm E(X^2)=1/2~ and ~\\mathrm E(X^4)=1/3~. For ~Y=7-2X^2~, give the mean then the variance.",
  spread,start(0,1),"6,1/3","First find the variance of the squared variable.",
  "The mean is ~7-2(1/2)=6~. Also ~\\operatorname{Var}(X^2)=1/3-1/4=1/12~.",
  "The offset has no effect on spread. Multiply by ~(-2)^2~ to obtain variance ~4/12=1/3~.","ordered");

section("Integrate each branch with its weight",undefined,10,[16,17,19],
  "For a piecewise density, split the expectation integral at every change in f. If the function g also changes rule, split at those points too. The contributions already include the branch probabilities. No extra weighting is required after integration.",
  ["Average a reciprocal response","The PDF is ~1/3~ on ~[1,2)~, ~2/3~ on ~[2,3]~ and zero elsewhere. With weight ~1/x~, the integral is ~\\ln(2)/3+2\\ln(3/2)/3=\\ln(9/2)/3~. This is about 0.50136. Each logarithm uses the limits of its own interval."]);
ask("Separate the mean contributions","A PDF equals ~3/4~ on ~[0,1)~ and ~1/4~ on ~[1,2]~, zero elsewhere. Give the first and second contributions to ~\\mathrm E(X)~ in order.",
  split,start(8,0),"3/8,3/8","The second interval has less probability but greater values of x.",
  "The first contribution is ~[3x^2/8]_0^1=3/8~.",
  "The second is ~[x^2/8]_1^2=3/8~. The contributions happen to agree although the probabilities differ.","ordered");
ask("Combine two second moments","For PDF ~3/4~ on ~[0,1)~ and ~1/4~ on ~[1,2]~, zero elsewhere, find ~\\mathrm E(X^2)~.",
  split,start(8,1),"5/6","Multiply both pieces by the same square weight.",
  "The first integral is ~[x^3/4]_0^1=1/4~. The second is ~[x^3/12]_1^2=7/12~.",
  "The sum is ~3/12+7/12=5/6~.");
ask("Calculate the combined variance","X has PDF ~3/4~ on ~[0,1)~ and ~1/4~ on ~[1,2]~, zero elsewhere. Find its variance.",
  split,start(8,1),"13/48","Combine first moments before squaring.",
  "The mean is ~3/8+3/8=3/4~. The second moment is ~1/4+7/12=5/6~.",
  "Hence the variance is ~5/6-9/16=13/48~.");
ask("Account for a gap","A PDF equals ~1/2~ on each of ~[0,1]~ and ~[3,4]~, and is zero elsewhere. Find ~\\mathrm E(X^2)~.",
  split,start(7,1),"19/3","There is no contribution from the interval between 1 and 3.",
  "The two weighted integrals are ~[x^3/6]_0^1=1/6~ and ~[x^3/6]_3^4=37/6~.",
  "Their sum is ~38/6=19/3~. The gap must stay excluded.");
ask("Invert a positive reading","The PDF is ~1/2~ on ~[1,2)~, ~1/4~ on ~[2,4]~ and zero elsewhere. Find ~\\mathrm E(1/X)~ to three decimal places.",
  split,start(6,0),"0.520","Use the logarithmic primitive on both intervals.",
  "The required expression is ~\\tfrac12\\ln(2/1)+\\tfrac14\\ln(4/2)=\\tfrac34\\ln2~.",
  "The value is ~0.519860\\ldots~, which rounds to 0.520. Retain the final zero.","precision");

section("Select the simpler transformed moment",undefined,12,[21,22,24,26],
  "For a square root the second moment simplifies because ~(\\sqrt X)^2=X~. For a reciprocal use a support where the required integrals exist. For an absolute value split the interval at any change of sign. Aim to express both moments as integrals in the original variable.",
  ["Take the square root of a rising reading","For density ~2x~ on ~[0,1]~ and zero elsewhere, put ~Y=\\sqrt X~. The mean is ~\\int_0^1 2x^{3/2}\\,dx=4/5~ and ~\\mathrm E(Y^2)=\\mathrm E(X)=2/3~. The variance is ~2/3-16/25=2/75~."]);
ask("Weight by a square root","X is uniform on ~[1,4]~. Find ~\\mathrm E(\\sqrt X)~.",
  root,start(8,0),"14/9","The uniform PDF is one divided by the support width.",
  "Use ~\\int_1^4 \\sqrt x/3\\,dx=[2x^{3/2}/9]_1^4~.",
  "Substitution gives ~2(8-1)/9=14/9~.");
ask("Simplify the second moment","X is uniform on ~[1,4]~ and ~Y=\\sqrt X~. Find ~\\mathrm E(Y^2)~.",
  root,start(8,1),"5/2","Square the output before doing any integration.",
  "Since ~Y^2=X~, the desired value is the original mean.",
  "For this uniform distribution the midpoint is ~(1+4)/2=5/2~.");
ask("Measure the variance after calibration","A raw value X is uniform on ~[1,4]~. The display shows ~Y=\\sqrt X~. Find ~\\operatorname{Var}(Y)~.",
  root,start(8,1),"13/162","Subtract the square of the transformed mean.",
  "The first moment is ~[2x^{3/2}/9]_1^4=14/9~ and the second moment is ~5/2~.",
  "Thus ~\\operatorname{Var}(Y)=5/2-196/81=(405-392)/162=13/162~.");
ask("Spot the nonlinear mistake","For X uniform on ~[1,4]~, a student says the mean of ~\\sqrt X~ is ~\\sqrt{5/2}~. Which explanation is correct?",
  root,start(8,0),"The mean of the roots is 14/9","Compare averaging after transformation with transforming the average.",
  "Integrating ~\\sqrt x/3~ gives ~14/9~. The suggested method calculates the square root of the original mean.",
  "The two positive quantities differ since ~(14/9)^2=196/81<5/2~.",
  ["Square roots preserve every mean","The mean of the roots is 14/9","The mean must be 5/2","The square root has no finite mean"]);
ask("Split an absolute deviation","X is uniform on ~[0,2]~. Find ~\\mathrm E(|X-1|)~.",
  loss,start(6,0),"1/2","The output changes rule at 1. Keep the uniform density factor in each integral.",
  "On the left integrate ~(1-x)/2~ from 0 to 1, giving ~1/4~. On the right integrate ~(x-1)/2~ from 1 to 2, also giving ~1/4~.",
  "The sum is ~1/2~. Signed errors would have cancelled.");
ask("Simplify a reciprocal weight","The density of X is ~2x/3~ on ~[1,2]~ and zero elsewhere. Find ~\\mathrm E(1/X)~.",
  weight,start(8,0),"2/3","Multiply the output by the PDF before choosing a primitive.",
  "Here ~x>0~, so ~(1/x)(2x/3)=2/3~.",
  "The integral ~\\int_1^2(2/3)\\,dx=2/3~. No logarithm is needed for this first moment.");
ask("Check the spread of a reciprocal","The density of X is ~2x/3~ on ~[1,2]~ and zero elsewhere. Which expression gives ~\\operatorname{Var}(1/X)~?",
  weight,start(8,1),"2 ln(2)/3 − 4/9","The second moment leaves one power of x in the denominator.",
  "The first moment is ~\\int_1^2 2/3\\,dx=2/3~. The second is ~\\int_1^2 2/(3x)\\,dx=2\\ln(2)/3~.",
  "Subtract the square of the first moment to get ~2\\ln(2)/3-4/9~.",
  ["2 ln(2)/3 − 2/3","4/9 − 2 ln(2)/3","2 ln(2)/3 − 4/9","2 ln(2)/3"]);

section("Build a payment model",undefined,7,[28,29,30],
  "Identify the measured input, its density and the exact output rule. Find the two moments needed for that rule. A variance must be non-negative and has squared units. A constant added to every payment affects the mean only.",
  ["Scale a squared observation","For X uniform on ~[0,1]~, a payment is ~Y=3+2X^2~. Integration gives ~\\mathrm E(X^2)=1/3~ and ~\\mathrm E(X^4)=1/5~. Thus ~\\mathrm E(Y)=11/3~ and ~\\operatorname{Var}(Y)=4(1/5-1/9)=16/45~."]);
ask("Use the payment weight","X has density ~3x^2~ on ~[0,1]~ and zero elsewhere. A payment is ~Y=5+10X^2~. Find ~\\mathrm E(Y)~.",
  spread,start(7,0),11,"Only the squared input is random in this formula.",
  "The second moment is ~\\int_0^1 3x^4\\,dx=3/5~.",
  "Linearity gives ~5+10(3/5)=11~.");
ask("Calculate the fourth input moment","For density ~3x^2~ on ~[0,1]~ and zero elsewhere, find the fourth moment of X needed for the variance of a payment based on ~X^2~.",
  spread,start(6,1),"3/7","Use ~x^4~ as the weight in the original density.",
  "The moment is ~\\int_0^1 x^4(3x^2)\\,dx~.",
  "The primitive gives ~[3x^7/7]_0^1=3/7~.");
ask("Determine payment risk","X has density ~3x^2~ on ~[0,1]~ and zero elsewhere. Find the exact variance of the payment ~Y=5+10X^2~.",
  spread,start(8,1),"48/7","First calculate the variance of the square. Apply the multiplier only after that.",
  "The second and fourth moments of X are ~3/5~ and ~3/7~. Hence ~\\operatorname{Var}(X^2)=3/7-(3/5)^2=12/175~.",
  "Multiply by ~10^2~ to obtain ~1200/175=48/7~ in squared payment units.");

export const fsMomentsDeck=assemble(advancedLessons.find(l=>l.id==="fsMoments")!,groups,cards,{model:weight,seed:start(8,0)},{
  hook:"A sensor reports the square root of its reading. Should you average the displayed values or take the square root of the average input?",
  objective:"Use a weighted density integral for expectations, variances and prediction errors, including piecewise and nonlinear rules.",
  success:"I can choose both output weights, integrate across all branches and check that the resulting variance has the correct scale.",
  codes:"9231 Further Probability & Statistics · 4.1 Continuous random variables · Moments of functions",
  homework:"X is uniform from 0 to 4. A display shows Y = 2 + 3√X. Calculate the mean of √X, then the mean of Y. Find the variance of Y and justify why the added 2 does not affect it.",
  examples,notes:[
    ["Weight","Multiply the output function by the original density once."],
    ["Loss","Squared error is minimised by predicting the mean."],
    ["Second moment","Square the whole output before weighting."],
    ["Branches","Split wherever either the density or the output rule changes."],
    ["Spread","Subtract the square of the mean from the second moment."]
  ]
});
