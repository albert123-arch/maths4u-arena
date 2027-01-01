import {advancedLessons} from "./public-advanced-lessons";
import type {S2ShiftScaleModel} from "./public-s2-shifting-and-scaling-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2ShiftScaleModel>();
const a="s2ShiftScaleOffset",b="s2ShiftScaleFactor",c="s2ShiftScaleSpread",d="s2ShiftScaleInverse",e="s2ShiftScaleCalibrate";
const start=(...v:number[])=>[...v,0];

section("Move the centre",undefined,10,[1,2,4],
  "A random variable assigns a number to each outcome. Its mean ~\\mu=E(X)~ is a probability-weighted average. Adding a constant b moves every value and the mean by b. In ~Y=X+b~, each deviation ~Y-E(Y)~ equals ~X-\\mu~. The variance, the mean squared deviation, stays the same.",
  ["Follow the two dots","Suppose X is equally likely to be 1 or 5. Its mean is 3 and its variance is ~[(-2)^2+2^2]/2=4~. Set ~Y=X+6~. The outcomes become 7 and 11 with mean 9. Both distances from the centre are still 2, so the variance is still 4."]);
ask("A fixed packing time","Picking an order takes X minutes with mean 13. Packing adds exactly 4 minutes. Find the mean total time in minutes.",
  a,start(0,0,0),17,"Every order receives the same addition.",
  "Write the total as ~T=X+4~.",
  "Its mean is ~E(X)+4=13+4=17~.");
ask("A balance reads high","A balance adds exactly 6 grams to every mass. Its readings have variance 11 square grams. Find the variance of the corrected mass in square grams.",
  a,start(14,0,0),11,"Consider the distance of each reading from its own mean.",
  "Subtracting 6 also subtracts 6 from the mean.",
  "The deviations are unchanged, so the corrected variance is 11.");
ask("Remove the mean","The mean of X is 8.5. Find the constant c such that ~E(X+c)=0~.",
  a,start(5,0,0),"-17/2","Write an equation in c.",
  "The shifted mean is ~8.5+c~.",
  "Solving ~8.5+c=0~ gives ~c=-8.5~.");
ask("An invariant","For ~Y=X+7~, which expression must equal ~X-E(X)~ for every outcome?",
  a,start(11,1,1),"~Y-E(Y)~","Move the reference point as well as the observation.",
  "Since ~E(Y)=E(X)+7~, the new deviation is ~(X+7)-(E(X)+7)~.",
  "The sevens cancel. Subtract the new mean from Y.",["~Y-E(X)~","~Y-E(Y)~","~Y+E(Y)~"]);
ask("Equal weights","X is equally likely to be −1 or 7. For ~Y=X-3~, give the mean followed by the variance.",
  a,start(8,1,0),[0,16],"List the two values of Y.",
  "They are −4 and 4 with equal weights, so the mean is 0.",
  "Both squared deviations are 16. Their average is 16.","ordered");

section("Scale and then shift",undefined,10,[6,7,9,10],
  "For fixed numbers a and b, ~E(aX+b)=aE(X)+b~. This follows by applying the transformation to every value in the weighted average. The probabilities still sum to one. A negative multiplier reverses the order of different values and zero collapses the distribution to a constant.",
  ["A score for unused time","A timer shows X minutes. A challenge awards ~Y=30-2X~ points. Times 4 and 10 occur with probabilities ~1/3~ and ~2/3~. Then ~E(X)=8~, giving ~E(Y)=30-16=14~. Directly, the scores are 22 and 10 and their weighted mean is also 14."]);
ask("Units of credit","Each completed job earns 5 credits and there is a fixed bonus of 2 credits. The mean number of jobs is 3.6. Find the expected credits.",
  b,start(0,0,0),20,"Apply the bonus once.",
  "With X jobs, the total is ~5X+2~.",
  "Its expectation is ~5(3.6)+2=20~.");
ask("A decreasing reward","~E(X)=7~ and ~Y=18-3X~. Find the expected value of Y.",
  b,start(4,0,1),-3,"Retain the negative sign on the multiplier.",
  "Expectation gives ~E(Y)=18-3E(X)~.",
  "Substitution gives ~18-21=-3~. A negative average is possible for this reward.");
ask("Use the weights","X is 2 with probability 0.7 and 12 otherwise. Find ~E(4X-9)~.",
  b,start(10,1,0),11,"First weight each value by its probability.",
  "The original expectation is ~2(0.7)+12(0.3)=5~.",
  "Hence ~E(4X-9)=4(5)-9=11~.");
ask("Order of operations","A score X with mean 9 first receives a bonus of 3 and is then doubled. By how much does its mean exceed that from doubling first and then adding 3?",
  b,start(12,0,1),3,"Write both rules with brackets.",
  "The first mean is ~2(9+3)=24~. The second is ~2(9)+3=21~.",
  "Subtracting gives a difference of 3 because only the first rule doubles the bonus.");
ask("One possible value","For ~Y=0X+4~, give the mean and variance of Y, in that order, whatever the distribution of X.",
  b,start(8,0,1),[4,0],"Try any two inputs.",
  "Every input leads to output 4, so the mean is 4.",
  "Every deviation is zero. The variance is 0.","ordered");

section("Measure the spread",undefined,11,[11,12,14,15],
  "Write ~Y=aX+b~. Then ~Y-E(Y)=a(X-E(X))~. Squaring and averaging gives ~\\operatorname{Var}(Y)=a^2\\operatorname{Var}(X)~. Taking the non-negative square root gives ~\\sigma_Y=\\lvert a\\rvert\\sigma_X~. Measure standard deviation in ordinary units and variance in squared units.",
  ["Change the direction of a scale","A reading has standard deviation 2. After applying ~Y=15-3X~, the SD is ~\\lvert-3\\rvert(2)=6~. Its variance is ~(-3)^2(4)=36~. Changing the 15 would alter the mean without changing either measure of spread."]);
ask("Squared factor","If ~\\operatorname{Var}(X)=5~, find ~\\operatorname{Var}(4X+9)~.",
  c,start(0,0,0),80,"Use the coefficient of X twice.",
  "The added 9 contributes no variance.",
  "The result is ~4^2(5)=80~.");
ask("Reflected measurements","The standard deviation of X is 2. Find the SD of ~7-3X~.",
  c,start(2,1,1),6,"Take the magnitude of the scale factor.",
  "Deviations from the mean are multiplied by −3.",
  "Their distances are multiplied by 3, giving an SD of ~3(2)=6~.");
ask("Halve the units","The variance of X is 7. Find the variance of ~(X-8)/2~ as a fraction.",
  c,start(9,1,0),"7/4","Identify the scale after expanding.",
  "The multiplier is ~1/2~ and the offset is −4.",
  "Variance is multiplied by ~1/4~, giving ~7/4~.");
ask("From metres to centimetres","A length in metres has variance 0.0025 square metres. Find the standard deviation in centimetres.",
  c,start(5,0,1),5,"Take a square root before converting an SD.",
  "The original SD is ~\\sqrt{0.0025}=0.05~ metres.",
  "Multiplying the length by 100 multiplies the SD by 100, giving 5 centimetres.");
ask("Check a proposed rule","Suppose X has positive variance. Which change preserves its variance for every such X?",
  c,start(14,1,0),"~Y=8-X~","The square of the multiplier must equal one.",
  "The three variance factors are 4, ~1/4~ and 1.",
  "Only the reflection with multiplier −1 retains the original variance.",["~Y=2X-2~","~Y=X/2~","~Y=8-X~"]);

section("Undo a transformation",undefined,10,[16,17,19],
  "When ~a\\ne0~, solve ~Y=aX+b~ for X. The original mean is ~(E(Y)-b)/a~ and the original variance is ~\\operatorname{Var}(Y)/a^2~. If an output SD is given, divide it by ~\\lvert a\\rvert~. The inverse fails at zero because every input then produces b.",
  ["Recover the unadjusted readings","An instrument reports ~Y=8-2X~. Its output mean is 14 and its SD is 6. Solving ~14=8-2E(X)~ gives ~E(X)=-3~. The input SD is ~6/2=3~ and the variance is 9. Check by transforming these moments forwards."]);
ask("Undo a fee","A charge is ~Y=2X+4~. Its mean is 14. Find the mean of X.",
  d,start(0,0,0),5,"Subtract the fixed fee before dividing.",
  "Use ~2E(X)=14-4=10~.",
  "Dividing by 2 gives a mean of 5.");
ask("Undo a reflection","~Y=4-2X~ has mean 14 and standard deviation 4. Give the mean and variance of X, in order.",
  d,start(12,1,1),[-5,4],"The sign matters for the mean and disappears from the variance.",
  "Solve ~4-2E(X)=14~ to obtain ~E(X)=-5~.",
  "The original SD is ~4/2=2~, so the variance is 4.","ordered");
ask("Restore the variance","The variance of ~Y=(3X-8)/5~ is 9. Find the variance of X.",
  d,start(5,0,1),25,"The multiplier of X is three fifths.",
  "Write ~9=(3/5)^2\\operatorname{Var}(X)~.",
  "Multiply by ~25/9~ to get 25.");
ask("Infer a second moment","A coded reading ~Y=2X+1~ has mean 9 and variance 20. Find ~E(X^2)~.",
  d,start(9,1,0),21,"Recover the original mean and variance separately.",
  "The mean of X is ~(9-1)/2=4~ and its variance is ~20/4=5~.",
  "Rearrange ~\\operatorname{Var}(X)=E(X^2)-[E(X)]^2~ to get ~5+16=21~.");
ask("Lost information","A data file contains only the transformed values from ~Y=0X+12~. Which statement about the original mean follows?",
  d,start(8,1,1),"It cannot be recovered from Y","Could two input distributions produce this file?",
  "Constant inputs of 1 and 9 would have different original means.",
  "Both would produce identical outputs of 12, so Y alone cannot determine the original mean.",["It must be 12","It cannot be recovered from Y","It must be zero"]);

section("Design a calibration",undefined,12,[21,22,24,26],
  "A required SD fixes the magnitude of the multiplier if the original SD is positive. Decide whether the scale must increase or decrease. For each possible sign, choose the offset from ~b=\\mu_Y-a\\mu_X~. Check both moments afterwards.",
  ["Two scales with the same moments","Start with mean 3 and SD 2. To reach mean 10 and SD 4, solve ~2\\lvert a\\rvert=4~. With ~a=2~, choose ~b=10-6=4~. With ~a=-2~, choose ~b=10+6=16~. Both scales have the same mean and SD. Only the first preserves rank order."]);
ask("Preserve the ranking","Scores have mean 3 and SD 2. For an increasing rule ~Y=aX+b~ with mean 20 and SD 6, give a followed by b.",
  e,start(0,0,0),[3,11],"Positive a maps larger values to larger values.",
  "The required multiplier is ~6/2=3~.",
  "Match the mean using ~b=20-3(3)=11~.","ordered");
ask("Reward the shortest time","Completion times have mean 3 and SD 2. Lower times should give higher scores. Give a and b for ~Y=aX+b~ with mean 20 and SD 6.",
  e,start(2,1,1),[-3,29],"Choose the sign to reverse the ranking.",
  "The magnitude of a is 3 and the direction requires ~a=-3~.",
  "Then ~b=20-(-3)(3)=29~.","ordered");
ask("Count the choices","A variable with SD 5 is transformed to have mean 0 and variance 100. With either direction permitted, how many ordered pairs of real constants ~a,b~ are possible for ~aX+b~?",
  e,start(4,0,0),2,"Solve for the scale before the shift.",
  "Since the target SD is 10, ~\\lvert a\\rvert=10/5=2~.",
  "Each of the two signs gives exactly one offset ~b=-aE(X)~. There are two pairs.");
ask("Standardise","X has mean 12 and variance 16. Give a and b, in order, for the increasing transformation ~aX+b~ with mean zero and variance one.",
  e,start(10,1,0),["1/4",-3],"Subtract the original mean and divide by the SD.",
  "The positive factor is ~1/\\sqrt{16}=1/4~.",
  "Expanding ~(X-12)/4~ gives ~X/4-3~.","ordered");
ask("A constant sensor","An instrument returns 7 on every trial. Can a fixed rule ~aX+b~ produce an output SD of 2?",
  e,start(8,1,0),"No, the output remains constant","Start from an input variance of zero.",
  "The output variance is ~a^2(0)=0~ for any real a.",
  "No choice of offset changes that variance. The requested SD is impossible.",["No, the output remains constant","Yes, choose a equal to 2","Yes, add 2 to every reading"]);
ask("Recover the direction","A conversion ~Y=aX+5~ changes the mean of X from −2 to 11. The variance of X is 9. Give a and the variance of Y.",
  e,start(14,1,1),[-3,81],"The fixed offset lets the mean determine the sign.",
  "Solve ~-2a+5=11~ to obtain ~a=-3~.",
  "The converted variance is ~(-3)^2(9)=81~.","ordered");
ask("Apply two calibrations","A signal X has mean 2 and variance 8. It is first converted to ~U=3X-1~ and then to ~Y=4-U/2~. Give the mean and variance of Y, in order.",
  e,start(6,0,1),["3/2",18],"Combine the transformations before applying either formula.",
  "Substitution gives ~Y=9/2-3X/2~, with mean ~9/2-3=3/2~.",
  "The variance is ~(3/2)^2(8)=18~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Identify the coefficient of the random variable. Apply the signed coefficient to the mean, its magnitude to the SD and its square to the variance. Add the constant only to the mean.",
  ["Recode a temperature","A temperature in degrees Celsius has mean 15 and variance 25. In degrees Fahrenheit the rule is ~F=1.8C+32~. The mean is ~1.8(15)+32=59~ and the SD is ~1.8(5)=9~. The resulting variance is 81 in squared Fahrenheit degrees."]);
ask("Exit · unchanged distances","The SD of a delivery time is 2.5 minutes. A fixed four-minute check is removed. Give the new SD in minutes.",
  a,start(4,0,0),"5/2","Subtract the same amount from every time.",
  "The mean also falls by 4 minutes, so deviations stay the same.",
  "The SD remains 2.5 minutes.");
ask("Exit · reversed scale","If X has variance 12, find the variance of ~Y=6-2.5X~.",
  c,start(3,1,0),75,"Square the multiplier, including its sign.",
  "The variance factor is ~(-2.5)^2=6.25~.",
  "Multiplying by 12 gives 75.");
ask("Exit · a new index","A measurement has mean 7 and SD 3. Find a and b, in order, so that ~aX+b~ is increasing with mean 50 and SD 6.",
  e,start(12,0,0),[2,36],"Match the scale before the centre.",
  "Since the rule increases, ~a=6/3=2~.",
  "Use ~b=50-2(7)=36~.","ordered");

export const s2ShiftScaleDeck=assemble(advancedLessons.find(l=>l.id==="s2ShiftScale")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can reversing a ranking leave the mean and spread unchanged?",
  objective:"Predict the effect of a linear transformation on a random variable and recover or design a calibration.",
  success:"I can explain why the sign matters for the mean and why an offset disappears from a variance.",
  codes:"9709 Probability & Statistics 2 · 6.2 · Linear combinations of random variables",
  homework:"A raw reading has mean 8 and variance 16. Find the mean and SD after applying ~Y=30-1.5X~. Design an increasing transformation of X with the same output mean and SD. Compare the two transformed values when the raw reading is 12 and explain the difference.",
  examples,notes:[
    ["Mean","~E(aX+b)=aE(X)+b~."],
    ["Variance","~\\operatorname{Var}(aX+b)=a^2\\operatorname{Var}(X)~."],
    ["Distance","~\\sigma_{aX+b}=\\lvert a\\rvert\\sigma_X~."],
    ["Inverse","For a nonzero scale, subtract the offset before dividing the mean."],
    ["Design","Select the sign from the required direction and check both moments."]
  ]
});
