import {advancedLessons} from "./public-advanced-lessons";
import type {FSInfiniteModel} from "./public-fs-infinite-intervals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSInfiniteModel>();
const exp="fsLimitExp",power="fsPowerSurvival",limit="fsMomentLimit",block="fsJoinedTail",both="fsTwoSidedLimit";
const start=(...v:number[])=>[...v,0];

section("Replace infinity by a limit",undefined,10,[1,2,4],
  "For an unbounded support starting at a, first integrate from a to a finite b. Then take the limit as ~b\\to\\infty~. For a positive rate k, ~e^{-kb}\\to0~. A CDF can approach one without reaching it at any finite input. A finite graph window may omit some probability.",
  ["Normalise a delayed start","A density is ~ce^{-2(x-1)}~ for ~x\\ge1~ and zero elsewhere. Up to ~b>1~ the area is ~c(1-e^{-2(b-1)})/2~. Its limit is ~c/2~, so ~c=2~. The remaining probability after b is ~e^{-2(b-1)}~. It is positive for every finite b."]);
ask("Find a decay multiplier","Let ~f(x)=ce^{-3x}~ for ~x\\ge0~ and zero elsewhere. Find c so that f is a density.",
  exp,start(4,0),3,"Integrate up to a finite limit and retain the factor from the exponent.",
  "The integral to b is ~[-ce^{-3x}/3]_0^b=c(1-e^{-3b})/3~.",
  "As b tends to infinity the exponential tends to zero. The limiting area is ~c/3=1~, so ~c=3~. The sign is valid.");
ask("Measure an omitted tail","The density is ~e^{-x}~ for ~x\\ge0~ and zero elsewhere. Give ~\\mathrm P(X>2)~ to three decimal places.",
  exp,start(4,0),"0.135","Look at the area remaining after the cut.",
  "The area between 2 and b is ~e^{-2}-e^{-b}~ for ~b>2~.",
  "Its limit is ~e^{-2}=0.135335\\ldots~, giving 0.135.","precision");
ask("Measure a bounded event on an infinite support","A waiting time has density ~e^{-x/2}/2~ for ~x\\ge0~ and zero elsewhere. Find ~\\mathrm P(1<X<4)~ to three decimal places.",
  exp,start(2,1),"0.471","Subtract two tails without rounding them first.",
  "The primitive is ~-e^{-x/2}~, so the probability is ~e^{-1/2}-e^{-2}~.",
  "This is ~0.471195\\ldots~, which gives 0.471.","precision");
ask("Condition on time already spent","X has density ~e^{-x}~ on ~x\\ge0~, zero elsewhere. Find ~\\mathrm P(X>4\\mid X>3)~ to three decimal places.",
  exp,start(6,0),"0.368","The later event is contained in the earlier one.",
  "For ~a\\ge0~, integrating to a finite b and taking the limit gives ~\\mathrm P(X>a)=e^{-a}~.",
  "The ratio is ~e^{-4}/e^{-3}=e^{-1}=0.367879\\ldots~, giving 0.368.","precision");
ask("Choose a high cutoff","For density ~2e^{-2x}~ on ~x\\ge0~ and zero elsewhere, find the 95th percentile to three decimal places.",
  exp,start(3,0),"1.498","The required upper tail is 0.05.",
  "The tail integral from q to infinity is ~e^{-2q}~. Set it equal to ~1/20~.",
  "Taking natural logarithms gives ~q=\\ln(20)/2=1.497866\\ldots~, so report 1.498.","precision");

section("Recover a power tail",undefined,10,[6,7,9,10],
  "For a density proportional to an inverse power, use a negative exponent and evaluate the primitive at the finite endpoint. For positive n, ~b^{-n}\\to0~ as ~b\\to\\infty~. The tail area starts at the cut and includes everything outside the drawing. For ~q\\ge1~, integrating ~n/x^{n+1}~ from q to infinity gives ~q^{-n}~.",
  ["Change the lower endpoint","Suppose ~f(x)=k/x^3~ for ~x\\ge2~ and zero elsewhere. The area up to b is ~k(1/8-1/(2b^2))~. Hence ~k=8~. For ~x\\ge2~, the tail is ~4/x^2~ and the CDF is ~1-4/x^2~. Below 2 the CDF is 0."]);
ask("Normalise an inverse cube","The function ~k/x^3~ for ~x\\ge1~ and zero elsewhere is a PDF. Find k.",
  power,start(2,0),2,"Write the integrand as a negative power of x.",
  "Up to b the integral is ~[-k/(2x^2)]_1^b=k/2-k/(2b^2)~.",
  "The limit gives ~k/2=1~, so ~k=2~. The density is positive throughout the support.");
ask("Find a tail beyond the picture","X has PDF ~2/x^3~ for ~x\\ge1~ and zero elsewhere. What probability lies beyond the displayed range ending at 5?",
  power,start(8,0),"1/25","The end of the axis is a finite cut.",
  "The integral from 5 to b is ~1/25-1/b^2~.",
  "Its limit is ~1/25~. A diagram stopping at 5 omits this probability.");
ask("Compare cuts within the window","For density ~2/x^3~ on ~x\\ge1~ and zero elsewhere, calculate ~\\mathrm P(2<X\\le5)~.",
  power,start(2,0),"21/100","Subtract the area beyond 5 from the whole tail above 2.",
  "The two tail probabilities are ~1/2^2=1/4~ and ~1/5^2=1/25~.",
  "The requested strip has probability ~1/4-1/25=21/100~.");
ask("Condition on a power tail","The density is ~3/x^4~ for ~x\\ge1~ and zero elsewhere. Find ~\\mathrm P(X>4\\mid X>2)~.",
  power,start(6,1),"1/8","The power of the tail is one less than the power in the density denominator.",
  "Integration gives ~\\mathrm P(X>q)=1/q^3~ for ~q\\ge1~.",
  "The ratio is ~(1/64)/(1/8)=1/8~.");
ask("Invert a long-tailed CDF","The PDF is ~2/x^3~ on ~x\\ge1~, zero elsewhere. Find the upper quartile.",
  power,start(2,0),2,"One quarter of the distribution must lie above the cut.",
  "The upper tail at q is ~q^{-2}~. Set ~1/q^2=1/4~.",
  "Solving gives ~q^2=4~. Only ~q=2~ meets the support condition.");

section("Check whether moments are finite",undefined,11,[11,12,14,15],
  "For an expectation multiply by the output weight first. Then take the limit of the weighted integral. A PDF can have total probability one even when a moment grows without bound. If the second moment is infinite and the first is finite there is no finite variance. A graph that flattens is insufficient evidence of convergence.",
  ["Compare two different limits","For ~f(x)=4/x^5~ on ~x\\ge1~ and zero elsewhere, the integral of ~xf(x)~ up to b is ~4(1-b^{-3})/3~. The mean is ~4/3~. The second moment is the limit of ~2(1-b^{-2})~, which is 2. Therefore the variance is ~2-16/9=2/9~."]);
ask("Calculate a finite mean","The PDF is ~3/x^4~ on ~x\\ge1~, zero elsewhere. Find the mean.",
  limit,start(3,0),"3/2","The graph shows a second moment. For the mean use just one factor of x.",
  "The integral is ~\\int_1^b3x^{-3}\\,dx=3/2-3/(2b^2)~.",
  "The second term tends to zero. The mean is ~3/2~.");
ask("Increase the moment order","X has density ~3/x^4~ for ~x\\ge1~ and zero elsewhere. Find ~\\mathrm E(X^2)~.",
  limit,start(8,0),3,"The second-moment integrand is an inverse square.",
  "For finite b the integral is ~\\int_1^b3x^{-2}\\,dx=3-3/b~.",
  "The limiting value is 3. The integral to 9 alone is less than this.");
ask("Combine finite moments","For PDF ~3/x^4~ on ~x\\ge1~ and zero elsewhere, calculate ~\\operatorname{Var}(X)~.",
  limit,start(4,0),"3/4","Obtain the limits of both moments before combining them.",
  "Integrating ~3/x^3~ and ~3/x^2~ from 1 to infinity gives ~\\mathrm E(X)=3/2~ and ~\\mathrm E(X^2)=3~.",
  "The variance is ~3-(3/2)^2=3/4~.");
ask("Diagnose logarithmic growth","For density ~2/x^3~ on ~x\\ge1~, zero elsewhere, which statement about the second moment is correct?",
  limit,start(4,1),"It has no finite limit","Write the weighted integrand before trying to use the power rule.",
  "Multiplying by ~x^2~ gives ~2/x~. Its integral from 1 to b is ~2\\ln b~.",
  "This grows without bound as b increases. The mean is finite, but the second moment and variance are not finite.",
  ["It equals 2","It is 1 because the PDF is normalised","It has no finite limit","It tends to zero"]);
ask("Check the first moment separately","A variable has density ~1/x^2~ for ~x\\ge1~ and zero elsewhere. Which pair correctly describes its total probability and mean?",
  limit,start(8,1),"Probability 1, no finite mean","Compare the limits before and after multiplying by x.",
  "The total mass up to b is ~1-1/b~, which tends to one.",
  "The first-moment integral up to b is ~\\ln b~, which increases without bound. There is no finite mean.",
  ["Probability 1, mean 1","Probability 1, no finite mean","Infinite probability, mean 1","Probability 0, no finite mean"]);

section("Attach an infinite tail to a finite block",undefined,10,[16,17,19],
  "At a join, integrate the bounded piece separately. For a cut in the unbounded piece, add the full earlier mass to the new integral or subtract the remaining tail from one. A conditional probability may require only the tail. State which formula applies at the cut.",
  ["Combine a rectangle with exponential decay","Let the density be k on ~[0,2]~, then ~ke^{-(x-2)}~ above 2 and zero below 0. The two areas are ~2k~ and k, so ~k=1/3~. Beyond 3 the remaining probability is ~e^{-1}/3~. This is the entire upper tail beyond 2 multiplied by ~e^{-1}~."]);
ask("Balance two parts","A density is c on ~[0,1]~, then ~ce^{1-x}~ for ~x>1~ and zero below zero. Find c.",
  block,start(2,0),"1/2","Use the substitution ~u=x-1~ for the tail.",
  "The finite block contributes c. The tail to b contributes ~c(1-e^{1-b})~, which tends to c.",
  "Set ~2c=1~ to get ~c=1/2~. Both pieces are non-negative.");
ask("Select a full cumulative formula","A PDF is ~1/2~ on ~[0,1]~, then ~e^{1-x}/2~ for ~x>1~ and zero below zero. Which formula gives ~F(x)~ for ~x>1~?",
  block,start(4,0),"1 − exp(1 − x)/2","Here exp(u) means e raised to the power u. Include the finite block.",
  "The area accumulated up to 1 is ~1/2~. The additional area up to x is ~(1-e^{1-x})/2~.",
  "Adding gives ~1-e^{1-x}/2~. This starts at level ~1/2~ and tends to 1.",
  ["1 − exp(1 − x)","exp(1 − x)/2","1 − exp(1 − x)/2","1/2 + exp(1 − x)/2"]);
ask("Use a cut in the second branch","A density is ~1/2~ on ~[0,1]~, then ~e^{1-x}/2~ for ~x>1~ and zero below zero. Find ~\\mathrm P(X>1+\\ln 4)~.",
  block,start(5,0),"1/8","Integrate just the unbounded branch beyond this cut.",
  "For ~q>1~, the probability above q is ~e^{1-q}/2~.",
  "At ~q=1+\\ln4~ the tail is ~e^{-\\ln4}/2=1/8~.");
ask("Cross into an inverse-square tail","A density is ~1/2~ on ~[0,1]~, then ~1/(2x^2)~ for ~x>1~ and zero below zero. Find ~\\mathrm P(1/2<X<2)~.",
  block,start(4,1),"1/2","Split the event at 1.",
  "The finite part has area ~(1-1/2)/2=1/4~. The second area is ~[-1/(2x)]_1^2=1/4~.",
  "The total is ~1/4+1/4=1/2~. The remaining tail after 2 is still positive.");
ask("Find a percentile in the tail","A density is ~1/2~ on ~[0,1]~ and ~1/(2x^2)~ for ~x>1~, zero below zero. Find the 90th percentile.",
  block,start(8,1),5,"The answer can lie beyond the visible window. Use the whole distribution as reference.",
  "The level 0.9 is beyond ~F(1)=1/2~. For ~q>1~, the upper probability is ~1/(2q)~.",
  "Set ~1/(2q)=0.1~. The solution is ~q=5~, which belongs to the second branch.");

section("Split a two-sided distribution",undefined,12,[21,22,24,26],
  "For an unbounded distribution in both directions, split at a convenient point and take the left and right limits separately. In a formula containing ~|x|~, use ~|x|=-x~ for negative x. Symmetry simplifies a probability calculation. To claim a zero mean by symmetry first check the two moment integrals are finite.",
  ["Use a negative support","Let ~f(x)=2e^{2x}~ for ~x\\le0~ and zero elsewhere. Between ~-b~ and 0 the area is ~1-e^{-2b}~, which tends to one. For ~x\\le0~, the CDF is ~e^{2x}~. Above 0 it is 1. The probability below ~-\\ln2~ is ~1/4~."]);
ask("Normalise a symmetric model","A density is ~ke^{-|x|}~ on the whole real line. Find k.",
  both,start(4,0),"1/2","The two half-lines have equal areas.",
  "On the negative side integrate ~ke^x~ from minus infinity to 0, giving k. On the positive side integrate ~ke^{-x}~ from 0 to infinity, again giving k.",
  "Thus ~2k=1~ and ~k=1/2~. Each half-line carries probability one half.");
ask("Evaluate a negative cutoff","X has density ~e^{-|x|}/2~ for all real x. Find ~\\mathrm P(X<-1)~ to three decimal places.",
  both,start(3,0),"0.184","On the left of zero the density increases as x moves right.",
  "Use ~e^x/2~ there. The integral from ~-b~ to ~-1~ is ~(e^{-1}-e^{-b})/2~.",
  "The limit is ~e^{-1}/2=0.183939\\ldots~, so the probability is 0.184.","precision");
ask("Use the reflected tail","X has density ~e^{-|x|}/2~ on the real line. Give ~F(1)~ to three decimal places.",
  both,start(5,0),"0.816","Find the right tail and take its complement.",
  "The area above 1 equals the area below ~-1~ by symmetry. This is ~e^{-1}/2~.",
  "The required level is ~1-e^{-1}/2=0.816060\\ldots~, giving 0.816.","precision");
ask("Measure a central interval","For density ~e^{-|x|}/2~ on the real line, find ~\\mathrm P(|X|<1)~ to three decimal places.",
  both,start(5,0),"0.632","The event excludes two equal tails.",
  "The area past either endpoint is ~e^{-1}/2~.",
  "Subtract both tails from one to obtain ~1-e^{-1}=0.632120\\ldots~, giving 0.632.","precision");
ask("Change the decay on both sides","A density is ~e^{-2|x|}~ for all real x. Find ~\\mathrm P(X>\\ln2)~.",
  both,start(5,1),"1/8","Use the positive branch and retain the factor from integration.",
  "For a positive cut q, the tail integral is ~e^{-2q}/2~.",
  "At ~q=\\ln2~ this equals ~2^{-2}/2=1/8~.");
ask("Average an absolute displacement","X has density ~e^{-|x|}/2~ on the real line. Find ~\\mathrm E(|X|)~.",
  both,start(6,0),1,"The weighted integrand is even. Double the integral on the positive half-line.",
  "The required truncated integral is ~\\int_0^b xe^{-x}\\,dx=[-(x+1)e^{-x}]_0^b~ by parts.",
  "This is ~1-(b+1)e^{-b}~. The exponential decay makes the product tend to zero, so the limit is 1.");
ask("Justify a signed mean","A symmetric density ~e^{-|x|}/2~ on the real line has ~\\mathrm E(|X|)=1~. Find ~\\mathrm E(X)~.",
  both,start(4,0),0,"Absolute integrability permits the two one-sided contributions to be combined.",
  "The integral of ~|x|f(x)~ is finite. Each half contributes ~1/2~ by symmetry.",
  "For the signed moment the left part is ~-1/2~ and the right is ~1/2~. The sum is zero.");

section("Finish a model with a long tail",undefined,7,[28,29,30],
  "Check normalisation before using the tail. For each new moment, reassess the integrand after weighting. A small upper probability may still make a significant contribution to the mean.",
  ["Check a shifted power model","Take ~f(x)=2/(1+x)^3~ for ~x\\ge0~ and zero elsewhere. The tail is ~1/(1+x)^2~ for non-negative x and starts at 1. With ~u=1+x~, the mean is ~\\int_1^\\infty(2u^{-2}-2u^{-3})\\,du=2-1=1~."]);
ask("Find the common multiplier","A PDF is c for ~0\\le x\\le1~, then ~c/x^3~ for ~x>1~, and zero below 0. Find c.",
  block,start(2,1),"2/3","The two intervals have different total areas despite equal heights at the join.",
  "The block contributes c and the tail contributes ~\\lim_{b\\to\\infty}c(1-1/b^2)/2=c/2~.",
  "Thus ~3c/2=1~ and ~c=2/3~, a positive scale.");
ask("Evaluate the long part","A PDF is ~2/3~ on ~[0,1]~, then ~2/(3x^3)~ above 1 and zero below 0. Find ~\\mathrm P(X>2)~.",
  power,start(2,0),"1/12","The cut is already in the tail branch.",
  "Use ~[-1/(3x^2)]_2^b=1/12-1/(3b^2)~.",
  "The limiting probability is ~1/12~. The first block lies outside the event.");
ask("Compute the full mean","A PDF is ~2/3~ on ~[0,1]~, then ~2/(3x^3)~ above 1 and zero below 0. Find the mean.",
  limit,start(6,0),1,"Multiply each density branch by x and include both contributions.",
  "The block gives ~\\int_0^1(2x/3)\\,dx=1/3~. The tail gives the limit of ~2(1-1/b)/3~ as b increases.",
  "The tail contribution is ~2/3~, so the mean is ~1/3+2/3=1~.");

export const fsInfiniteDeck=assemble(advancedLessons.find(l=>l.id==="fsInfinite")!,groups,cards,{model:exp,seed:start(4,0)},{
  hook:"The graph stops at 5 and its curve is almost level. How much probability has been left off the page, and can a moment still grow without bound?",
  objective:"Use finite cutoffs and limits to normalise unbounded densities and calculate tail probabilities and moments, including several branches.",
  success:"I can account for unseen tails, split limits on the real line and explain why a normalised distribution may lack a finite moment.",
  codes:"9231 Further Probability & Statistics · 4.1 Continuous random variables · Infinite intervals",
  homework:"A density equals k from 0 to 2 and 8k/x³ for x above 2, with zero density for negative x. Determine k using a limit. Find the probability of exceeding 4. Calculate the mean and check whether a finite second moment exists.",
  examples,notes:[
    ["Limit","Integrate to a finite bound, then take its limit."],
    ["Tail","A graph window can omit part of the probability."],
    ["Moment","Check convergence again after applying the weight."],
    ["Join","Carry the bounded contribution forward for a cumulative probability."],
    ["Two sides","Evaluate the left and right improper integrals separately."]
  ]
});
