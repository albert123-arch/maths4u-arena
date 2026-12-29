import {advancedLessons} from "./public-advanced-lessons";
import type {FSMixedContinuousModel} from "./public-fs-mixed-continuous-variables-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSMixedContinuousModel>();
const ramp="fsReviewCalibration",left="fsReviewAllowance",cost="fsReviewCost",score="fsReviewReliability",fold="fsReviewDeviation";
const start=(...v:number[])=>[...v,0];

section("Reconstruct a calibration model",undefined,10,[1,2,4],
  "In a linked problem start by recording the support, every join and what each symbol measures. A density must stay non-negative and integrate to one. For interval probabilities use areas. For a percentile first locate its cumulative branch. Keep exact results for later calculations.",
  ["Locate a percentile before solving","A continuous reading has PDF ~kx~ on ~[0,2)~, then k on ~[2,3]~ and zero elsewhere. The two areas are ~2k~ and k, so ~k=1/3~. The cumulative probability at 2 is ~2/3~. Its upper quartile is on the second branch. Solve ~2/3+(q-2)/3=3/4~ to obtain ~q=9/4~."]);
ask("Determine the scale","A machine reading X has density ~cx~ for ~0\\le x<1~, ~c/2~ for ~1\\le x\\le3~ and zero elsewhere. Find c.",
  ramp,start(4,0),"2/3","Calculate the area of the ramp and the area of the level part separately.",
  "The ramp contributes ~\\int_0^1cx\\,dx=c/2~. The plateau contributes ~2(c/2)=c~.",
  "Thus ~3c/2=1~ and ~c=2/3~. Both pieces are non-negative, so this gives a valid model.");
ask("Measure a working range","The PDF of X is ~2x/3~ on ~[0,1)~ and ~1/3~ on ~[1,3]~, zero elsewhere. Find ~\\mathrm P(1/2<X<2)~.",
  ramp,start(8,0),"7/12","The range includes pieces of both branches.",
  "From ~1/2~ to 1 the area is ~[x^2/3]_{1/2}^1=1/4~. From 1 to 2 it is ~1/3~.",
  "The combined probability is ~1/4+1/3=7/12~.");
ask("Account for a screening rule","A reading has CDF ~x^2/3~ on ~[0,1]~ and ~x/3~ on ~[1,3]~. Given ~X>1/2~, find ~\\mathrm P(X<2\\mid X>1/2)~.",
  ramp,start(8,1),"7/11","Compare the accepted area with the entire area after screening.",
  "The lower level is ~F(1/2)=1/12~ and the upper level is ~F(2)=2/3~. The overlap is ~7/12~.",
  "The conditioning probability is ~11/12~. Divide to obtain ~7/11~.");
ask("Choose a lower warning point","A calibration CDF is ~x^2/3~ from 0 to 1 and ~x/3~ from 1 to 3. Find the lower quartile to three decimal places.",
  ramp,start(3,1),"0.866","Compare the target 0.25 with the cumulative height at the join.",
  "As ~F(1)=1/3>1/4~, solve ~q^2/3=1/4~ on the first branch.",
  "The valid root is ~\\sqrt3/2=0.866025\\ldots~. This gives 0.866, which is below the join.","precision");
ask("Specify two upper settings","For CDF ~x^2/3~ on ~[0,1]~ and ~x/3~ on ~[1,3]~, find the median then the upper quartile.",
  ramp,start(9,1),"3/2,9/4","Both targets exceed the first branch area.",
  "Use ~F(x)=x/3~ since the cumulative levels are above ~1/3~.",
  "The equations ~m/3=1/2~ and ~q/3=3/4~ give ~3/2~ and ~9/4~. Both are in the second interval.","ordered");

section("Measure the remaining allowance",undefined,10,[6,7,9,10],
  "If a fixed budget is reduced by a random amount X, small remainders correspond to high values of X. For ~Y=B-X~, write the CDF ~G(y)=1-F(B-y)~ on the mapped support. Check both endpoint levels and the image of every join before differentiating.",
  ["Reverse a known distribution","For a load between 0 and 4 with ~F(x)=x^2/16~, the remainder is ~Y=4-X~. On ~[0,4]~, ~G(y)=1-(4-y)^2/16~, extended by 0 on the left and 1 on the right. The PDF is ~(4-y)/8~ inside and zero elsewhere. The chance of at most one unit remaining is ~7/16~."]);
ask("Find the new breakpoint","An input has support ~[0,3]~ with a density change at 1. The remaining allowance is ~Y=3-X~. Where does the output CDF change its interior rule?",
  left,start(8,0),2,"The first branch in Y comes from the last branch in X.",
  "The input endpoint 3 maps to 0, the join at 1 maps to ~3-1=2~, and input 0 maps to 3.",
  "Thus the interior change occurs at ~y=2~.");
ask("Choose a lower-tail formula","The CDF F equals ~x^2/3~ on ~[0,1]~ and ~x/3~ on ~[1,3]~. For ~Y=3-X~, which expression gives ~G(y)~ on ~0\\le y\\le2~?",
  left,start(6,0),"y/3","On this output segment the input cutoff runs from 3 down to 1.",
  "The event is ~X\\ge3-y~, with ~3-y\\in[1,3]~. Use the later input formula.",
  "Then ~G(y)=1-(3-y)/3=y/3~. Its height at the join is ~2/3~.",
  ["(3 − y)/3","y²/3","1 − (3 − y)²/3","y/3"]);
ask("Use the later output rule","X has CDF ~x^2/3~ on ~[0,1]~ and ~x/3~ on ~[1,3]~. For ~Y=3-X~, find ~\\mathrm P(Y\\le2.5)~.",
  left,start(10,0),"11/12","This cut corresponds to an input below one.",
  "The event becomes ~X\\ge1/2~. The cumulative input level is ~F(1/2)=(1/2)^2/3=1/12~.",
  "The surviving input probability is ~1-1/12=11/12~.");
ask("Differentiate the final branch","The CDF of a remaining allowance is ~G(y)=1-(3-y)^2/3~ for ~2<y<3~. Find the output density at ~y=11/4~.",
  left,start(11,1),"1/6","The inverse function and the complement each provide a negative sign.",
  "Differentiation gives ~g(y)=2(3-y)/3~.",
  "At ~11/4~ this is ~2(1/4)/3=1/6~.");
ask("Check an output band using two methods","The CDF of Y is ~y/3~ on ~[0,2]~ and ~1-(3-y)^2/3~ on ~[2,3]~. Find ~\\mathrm P(1.5<Y<2.5)~.",
  left,start(10,1),"5/12","Use the appropriate cumulative formula at each end and compare with an area split at 2.",
  "The cumulative difference is ~11/12-1/2=5/12~.",
  "The early rectangle contributes ~0.5/3=1/6~. The later area is ~\\int_2^{2.5}2(3-y)/3\\,dy=1/4~. Their sum confirms ~5/12~.");

section("From readings to operating cost",undefined,11,[11,12,14,15],
  "To work with a charge based on X, calculate the necessary moments with the density of X. For ~C=a+bX~ the expected charge is ~a+b\\mathrm E(X)~ and the variance is ~b^2\\operatorname{Var}(X)~. A non-linear charge may require higher moments. Keep units clear when reporting a variance or standard deviation.",
  ["Use a linear tariff","For a reading with mean ~5/4~ and variance ~3/16~, a charge of ~C=2+4X~ has mean ~2+4(5/4)=7~. Its variance is ~16(3/16)=3~ in squared currency units. Its standard deviation is ~\\sqrt3~ in currency units."]);
ask("Integrate the first moment","The PDF of a reading is ~2x/3~ on ~[0,1)~ and ~1/3~ on ~[1,3]~, zero elsewhere. Find its mean.",
  cost,start(12,0),"14/9","Apply weight x to both branches.",
  "The first contribution is ~[2x^3/9]_0^1=2/9~. The second is ~[x^2/6]_1^3=4/3~.",
  "The mean is ~2/9+12/9=14/9~. It lies inside the support.");
ask("Apply the squared weight","X has PDF ~2x/3~ on ~[0,1)~ and ~1/3~ on ~[1,3]~, zero elsewhere. Find ~\\mathrm E(X^2)~.",
  cost,start(12,1),"55/18","Change the weight while keeping the two limits intact.",
  "Integrate ~2x^3/3~ from 0 to 1, giving ~1/6~. Integrate ~x^2/3~ from 1 to 3, giving ~26/9~.",
  "This gives ~1/6+26/9=(3+52)/18=55/18~.");
ask("Find the reading variance","A reading X has mean ~14/9~ and second moment ~55/18~. Find its exact variance.",
  cost,start(12,1),"103/162","Choose a denominator divisible by 18 and 81.",
  "Use ~\\operatorname{Var}(X)=55/18-(14/9)^2~.",
  "This is ~495/162-392/162=103/162~. The variance is positive.");
ask("Price a reading","A reading has mean ~14/9~ and variance ~103/162~. The charge is ~C=4+9X~. Give the mean then the variance of C.",
  cost,start(9,0),"18,103/2","The charge has an offset and a rate. Only the rate affects spread.",
  "The expected charge is ~4+9(14/9)=18~.",
  "The variance is ~9^2(103/162)=103/2~. This second quantity has squared units.","ordered");
ask("Evaluate a curved tariff","A reading has mean ~14/9~ and second moment ~55/18~. A tariff charges ~T=2+6X^2~. Find the expected charge.",
  cost,start(12,1),"61/3","The charge uses the square of each observation.",
  "Use ~\\mathrm E(T)=2+6\\mathrm E(X^2)~. Squaring the mean would miss the variation in the readings.",
  "The answer is ~2+6(55/18)=2+55/3=61/3~.");

section("Compress an unbounded delay into a score",undefined,10,[16,17,19],
  "A tail integral can be more useful than the input CDF when a score falls as a delay grows. Evaluate the integral with a finite upper bound, take its limit and check its value at the lower endpoint. Then translate the output event to a delay threshold. State what happens at a limiting score of zero.",
  ["Start from a survival probability","For ~x\\ge0~ a delay has upper probability ~1/(1+x)~. A score is ~Y=1/(1+X)~. For ~0<y<1~, the original event is ~X\\ge1/y-1~, so ~G(y)=1/(1+1/y-1)=y~. Its CDF has outer levels 0 and 1. The score is uniform between zero and one."]);
ask("Find the tail of a delay","A delay has PDF ~2/(1+x)^3~ for ~x\\ge0~ and zero elsewhere. Which expression gives ~\\mathrm P(X>t)~ for ~t\\ge0~?",
  score,start(4,0),"1/(1 + t)²","Integrate the PDF from t to a finite b and then take a limit.",
  "The integral is ~[-(1+x)^{-2}]_t^b=(1+t)^{-2}-(1+b)^{-2}~.",
  "The second term vanishes in the limit. The remaining expression is one at zero and tends to zero for large t.",
  ["1 − 1/(1 + t)²","1/(1 + t)²","2/(1 + t)³","1/(1 + t)"]);
ask("Invert the score cutoff","A non-negative delay is reported as ~Y=1/(1+X)~. Find the smallest input delay for which ~Y\\le1/4~.",
  score,start(2,0),3,"All denominators are positive.",
  "The inequality gives ~4\\le1+X~.",
  "The event is ~X\\ge3~, so the least acceptable input is 3.");
ask("Find the probability of a low score","X has upper probability ~1/(1+x)^2~ for ~x\\ge0~. For ~Y=1/(1+X)~, calculate ~\\mathrm P(Y\\le3/8)~.",
  score,start(3,0),"9/64","A low score occurs for a large delay.",
  "For ~0<y\\le1~, ~G(y)=\\mathrm P(X\\ge1/y-1)=1/(1/y)^2=y^2~.",
  "Thus ~G(3/8)=9/64~. Below zero the CDF is zero and above one it is one.");
ask("Evaluate the expected score","The CDF of a continuous score Y is ~y^2~ for ~0\\le y\\le1~, with outer levels zero and one. Find ~\\mathrm E(Y)~.",
  score,start(8,1),"2/3","Integrate against the derivative of the CDF.",
  "The density is ~g(y)=2y~ on the unit interval and zero elsewhere.",
  "The expected score is ~\\int_0^1 y(2y)\\,dy=2/3~. This stays within the score range.");
ask("Calculate the mean delay directly","X has PDF ~2/(1+x)^3~ for ~x\\ge0~ and zero elsewhere. Find the expected delay.",
  score,start(4,0),1,"In the weighted integral put ~u=1+x~ and replace x by ~u-1~.",
  "The new integrand is ~2u^{-2}-2u^{-3}~ for ~u\\ge1~. A primitive is ~-2/u+1/u^2~.",
  "Its limit at infinity is zero and its value at 1 is ~-1~. The difference gives a finite mean of 1.");

section("Investigate a squared error",undefined,12,[21,22,24,26],
  "For an error X of either sign, the event ~X^2\\le y~ accepts a central input interval if y is non-negative. Clip the two ends before integrating and check where either one stops moving. If the density is asymmetric, equal input widths can still have different probabilities.",
  ["Compare two sides of a biased reading","For ~f(x)=2(x+1)/9~ on ~[-1,2]~ and zero elsewhere, ~F(x)=(x+1)^2/9~ on the support. A squared error at most ~1/4~ corresponds to ~-1/2\\le X\\le1/2~. The probability is ~((3/2)^2-(1/2)^2)/9=2/9~."]);
ask("Normalise an asymmetric error","A machine error X has PDF ~k(x+2)~ for ~-2\\le x\\le1~ and zero elsewhere. Find k.",
  fold,start(4,0),"2/9","Use the full width from −2 to 1.",
  "The unscaled area is ~[(x+2)^2/2]_{-2}^1=9/2~.",
  "Thus ~k=2/9~. Since ~x+2\\ge0~ throughout the support, this is a valid density.");
ask("Find a change in the squared-error law","An error has positive density inside ~[-2,1]~ and zero elsewhere. For ~Y=X^2~, give the positive internal breakpoint caused by an endpoint, then the largest output.",
  fold,start(4,1),[1,4],"Find when each expanding root first meets a support boundary.",
  "The positive side stops growing at ~y=1^2=1~.",
  "The negative side continues to ~y=(-2)^2=4~. The output extends from zero to four.","ordered");
ask("Measure a small error tolerance","An error X has CDF ~(x+2)^2/9~ on ~[-2,1]~. Find ~\\mathrm P(X^2\\le1/4)~.",
  fold,start(2,0),"4/9","Use the two limits −0.5 and 0.5.",
  "Both are in the support, so the probability is ~F(1/2)-F(-1/2)~.",
  "The difference is ~((5/2)^2-(3/2)^2)/9=4/9~.");
ask("Select an early CDF rule","An error X has CDF ~(x+2)^2/9~ on ~[-2,1]~. For ~Y=X^2~, which expression gives ~G(y)~ on ~0\\le y\\le1~?",
  fold,start(3,1),"8√y/9","Subtract the level at the negative root from the level at the positive root.",
  "The difference is ~((2+\\sqrt y)^2-(2-\\sqrt y)^2)/9~.",
  "The constant and quadratic terms cancel, leaving ~8\\sqrt y/9~. At 1 this gives ~8/9~.",
  ["(2 + √y)²/9","4√y/9","8√y/9","8y/9"]);
ask("Clip at the right endpoint","An error X has CDF ~(x+2)^2/9~ on ~[-2,1]~. Find ~\\mathrm P(X^2\\le9/4)~.",
  fold,start(6,0),"35/36","The positive root exceeds the support.",
  "Clip the requested interval to ~[-3/2,1]~. The upper level is 1.",
  "The lower level is ~(2-3/2)^2/9=1/36~. Subtraction gives ~35/36~.");
ask("Differentiate a clipped branch","For ~1<y<4~ the squared-error CDF is ~G(y)=1-(2-\\sqrt y)^2/9~. Find ~g(9/4)~.",
  fold,start(6,1),"1/27","Apply the chain rule twice, including the derivative of the root.",
  "The density is ~g(y)=(2-\\sqrt y)/(9\\sqrt y)~ on this interval.",
  "At ~y=9/4~ the numerator is ~1/2~ and the denominator is ~27/2~, giving ~1/27~.");
ask("Set a median squared tolerance","A squared error has CDF ~8\\sqrt y/9~ for ~0\\le y\\le1~, then ~1-(2-\\sqrt y)^2/9~ up to 4. Find its median.",
  fold,start(2,1),"81/256","Compare the cumulative level at the join with one half.",
  "Since ~G(1)=8/9~, the median lies in the first branch. Solve ~8\\sqrt m/9=1/2~.",
  "This gives ~\\sqrt m=9/16~ and ~m=81/256~. The squared value lies within the selected branch.");

section("Audit a score from first principles",undefined,7,[28,29,30],
  "Before finishing, check that probabilities are between zero and one, that a density integrates to one and that the final units match the question. For a transformation test a pair of corresponding events using the original variable as an independent check.",
  ["Use a complementary score","A variable X on ~[0,1]~ has ~F(x)=x^4~ there. The score ~Y=1-X^4~ has ~G(y)=1-F((1-y)^{1/4})=y~ for ~0\\le y\\le1~. The score is uniform. The expected value is ~1/2~, which also follows from ~1-\\int_0^1 4x^7\\,dx~."]);
ask("Check a delayed job","For a non-negative delay X with score ~Y=1/(1+X)~, ~\\mathrm P(X>x)=1/(1+x)^2~ when ~x\\ge0~. Given a delay above 1, find the probability that the delay exceeds 3.",
  score,start(2,0),"1/4","Compare the smaller upper tail with the larger one.",
  "The overlap is the event ~X>3~, of probability ~1/16~. The given event has probability ~1/4~.",
  "The conditional probability is ~(1/16)/(1/4)=1/4~. On the score scale the two cuts are one quarter and one half.");
ask("Check a score interval in two ways","A delay has upper probability ~1/(1+x)^2~ for ~x\\ge0~. The score is ~Y=1/(1+X)~. Calculate ~\\mathrm P(1/4<Y<3/4)~.",
  score,start(6,1),"1/2","The event maps to a bounded delay interval. You can also integrate the score density.",
  "The input event is ~1/3<X<3~, so the probability is ~9/16-1/16=1/2~.",
  "The score CDF is ~y^2~ on the unit interval. Its density gives ~\\int_{1/4}^{3/4}2y\\,dy=1/2~ as a second check.");
ask("Verify the spread of a bonus","A delay X has tail ~1/(1+x)^2~ for ~x\\ge0~. The bonus is ~B=6Y~ where ~Y=1/(1+X)~. Calculate the variance of B.",
  score,start(8,1),2,"Obtain the score distribution before applying the bonus multiplier.",
  "For ~0<y<1~, the upper delay tail gives ~G(y)=y^2~. Using density ~2y~ gives ~\\mathrm E(Y)=2/3~ and ~\\mathrm E(Y^2)=1/2~.",
  "Thus ~\\operatorname{Var}(B)=36(1/2-4/9)=2~. The variance has squared bonus units.");

export const fsMixedContinuousDeck=assemble(advancedLessons.find(l=>l.id==="fsMixedContinuous")!,groups,cards,{model:ramp,seed:start(4,0)},{
  hook:"A machine reports a reading, an allowance and a cost. How can you check all three reports using a single probability model?",
  objective:"Select and combine density, cumulative, moment and transformation methods in linked problems with finite or unbounded support.",
  success:"I can justify the chosen event, carry exact values between parts and verify a final probability or expectation independently.",
  codes:"9231 Further Probability & Statistics · 4.1 Continuous random variables · Mixed problems",
  homework:"The density of X is kx on [0, 2] and k on (2, 4], zero elsewhere. Find k and the complete CDF. Find the mean and upper quartile. For Y = 4 − X, derive its CDF and check its lower quartile using the original distribution.",
  examples,notes:[
    ["Model","Locate every boundary and assign each integral its own rule."],
    ["Allowance","A small remaining allowance corresponds to a large input."],
    ["Cost","Apply the tariff to each observation before taking expectations."],
    ["Delay","Evaluate unseen tail mass with a limit."],
    ["Error","Include every preimage allowed by the original support."]
  ]
});
