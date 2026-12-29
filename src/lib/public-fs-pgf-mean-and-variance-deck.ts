import {advancedLessons} from "./public-advanced-lessons";
import type {FSPgfMomentsModel} from "./public-fs-pgf-mean-and-variance-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSPgfMomentsModel>();
const a="fsPgfDerivative",b="fsPgfBinMoments",c="fsPgfTangent",d="fsPgfSolveMass",e="fsPgfSameMean";
const start=(...v:number[])=>[...v,0];

section("Differentiate before substituting",undefined,10,[1,2,4],
  "Assume the first two moments are finite. In ~G(t)=\\sum_r p_rt^r~, differentiation gives ~rp_rt^{r-1}~ from each positive power. Substituting one then gives ~G'(1)=\\sum_r rp_r=\\mathrm E(X)~. A second differentiation gives ~G''(1)=\\sum_r r(r-1)p_r=\\mathrm E(X(X-1))~. Terms of degree below the order of differentiation disappear.",
  ["A box of counters","A count has PGF ~G(t)=(2+3t+t^3+2t^4)/8~. Hence ~G'(t)=(3+3t^2+8t^3)/8~ and ~G''(t)=(6t+24t^2)/8~. At one the derivatives are ~14/8=7/4~ and ~30/8=15/4~. Directly weighting counts 0, 1, 3, 4 gives the same mean."]);
ask("Find the slope at one","For ~G(t)=(2+3t+t^3+2t^4)/8~, use the first derivative to find the mean.",
  a,start(8,0),"7/4","Leave t in place until after differentiation.",
  "Differentiate to obtain ~G'(t)=(3+3t^2+8t^3)/8~.",
  "At one the numerator is fourteen, so the mean is ~7/4~.");
ask("Differentiate twice","For ~G(t)=(2+3t+t^3+2t^4)/8~, find ~G''(1)~.",
  a,start(8,1),"15/4","The constant and linear terms contribute nothing after two derivatives.",
  "The remaining numerator becomes ~6t+24t^2~.",
  "At one the result is ~30/8=15/4~.");
ask("Identify the multiplier","An outcome of four has probability ~1/4~. Find its contribution to the value of the second PGF derivative at one.",
  a,start(8,1),3,"Differentiate the fourth power twice.",
  "The multiplier is ~4(4-1)=12~.",
  "Multiply by ~1/4~ to get three.");
ask("Detect early substitution","A student evaluates a PGF at one, gets one and differentiates that constant. Which information has been lost?",
  a,start(0,0),"The way the function changes with t","Compare the curve with a single point.",
  "Substituting first keeps only the sum of the coefficients.",
  "To recover the slope we need the dependence on t. Differentiate first, then evaluate at one.",["The total probability","The way the function changes with t","The value of the PGF at one","The fact that all probabilities sum to one"]);
ask("Recover a raw second moment","For ~G'(1)=7/4~ and ~G''(1)=15/4~, find ~\\mathrm E(X^2)~.",
  a,start(8,1),"11/2","Expand ~X(X-1)~.",
  "The second derivative gives ~\\mathrm E(X^2)-\\mathrm E(X)~.",
  "Add the first derivative to get ~15/4+7/4=11/2~.");

section("Turn factorial moments into variance",undefined,10,[6,7,9,10],
  "Since ~X^2=X(X-1)+X~, the variance is ~G''(1)+G'(1)-[G'(1)]^2~. For ~G(t)=(1-p+pt)^n~, the chain rule gives ~G'(1)=np~ and ~G''(1)=n(n-1)p^2~. Combining these gives ~np(1-p)~.",
  ["A count of successful reads","Four independent reads each succeed with probability ~3/4~. The PGF is ~((1+3t)/4)^4~. The mean is three and the second derivative at one is ~12(3/4)^2=27/4~. Hence the variance is ~27/4+3-9=3/4~."]);
ask("Apply the chain rule","Find ~G'(1)~ when ~G(t)=((1+3t)/4)^4~.",
  b,start(4,1),3,"Differentiate the inside as well as the fourth power.",
  "The derivative is ~4((1+3t)/4)^3(3/4)~.",
  "The bracket becomes one at one, leaving three.");
ask("Retain both chain factors","For ~G(t)=((1+3t)/4)^4~, find the second derivative at one.",
  b,start(4,1),"27/4","Each differentiation contributes a factor of three quarters.",
  "The degree multipliers are four and three.",
  "Thus ~G''(1)=12(3/4)^2=27/4~.");
ask("Check a Bernoulli variable","The PGF ~G(t)=(1+3t)/4~ has zero second derivative. Find the variance.",
  b,start(1,1),"3/16","A linear PGF can still describe a random count.",
  "The mean is ~3/4~ and ~G''(1)=0~.",
  "The variance is ~0+3/4-9/16=3/16~.");
ask("Compare complementary probabilities","For ~G(t)=((3+t)/4)^4~, give the mean and variance in that order.",
  b,start(4,0),[1,0.75],"Find the derivatives at one for four trials with success probability one quarter.",
  "The first derivative is ~4/4=1~. The second is ~12/16=3/4~ at one.",
  "The variance is ~3/4+1-1^2=3/4~.","ordered");
ask("Recover two binomial parameters","A binomial count has mean two and variance 1.5. Find the trial count n and probability p in that order.",
  b,start(8,0),[8,0.25],"Divide the variance by the mean.",
  "The quotient equals ~1-p=1.5/2=0.75~, giving ~p=0.25~.",
  "Now ~np=2~ gives ~n=8~, a valid integer.","ordered");

section("Work with a rational PGF",undefined,11,[11,12,14,15],
  "Let F count failures before the first success. With ~q=1-p~ its PGF is ~G(t)=p(1-qt)^{-1}~. Differentiate to obtain ~G'(t)=pq(1-qt)^{-2}~ and ~G''(t)=2pq^2(1-qt)^{-3}~. At one, use ~1-q=p~. The mean is ~q/p~ and the variance simplifies to ~q/p^2~.",
  ["A sensor retries","With ~p=0.4~, failures before success have mean ~0.6/0.4=1.5~ and second factorial moment ~2(0.6)^2/(0.4)^2=4.5~. The variance is ~4.5+1.5-1.5^2=3.75~. Including the successful trial increases the mean to 2.5 and leaves the variance at 3.75."]);
ask("Evaluate a rational derivative","For ~G(t)=2/(5-3t)~, find the expected count.",
  c,start(4,0),1.5,"The negative exponent and negative inner derivative give a positive sign.",
  "Differentiate to get ~6/(5-3t)^2~.",
  "At one the result is ~6/4=1.5~.");
ask("Differentiate the denominator again","For ~G(t)=2/(5-3t)~, calculate ~G''(1)~.",
  c,start(4,0),4.5,"Differentiate ~6(5-3t)^{-2}~.",
  "The second derivative is ~36(5-3t)^{-3}~.",
  "At one this is ~36/8=4.5~.");
ask("Calculate spread from a slope and curvature","A waiting count has ~G'(1)=1.5~ and ~G''(1)=4.5~. Find its variance.",
  c,start(4,0),3.75,"Convert the second factorial moment to the raw second moment.",
  "The raw second moment is ~4.5+1.5=6~.",
  "Subtract the square of the mean to get ~6-2.25=3.75~.");
ask("Include the successful attempt","For ~T=F+1~ let ~H(t)=tG(t)~ with ~G'(1)=1.5~ and ~G''(1)=4.5~. Find ~H''(1)~.",
  c,start(4,1),7.5,"Differentiate the product twice.",
  "We have ~H'=G+tG'~ and ~H''=2G'+tG''~.",
  "At one the value is ~2(1.5)+4.5=7.5~.");
ask("Solve for an unknown chance","The PGF of trials through the first success is ~pt/(1-(1-p)t)~. Its tangent at one has slope two. Find p.",
  c,start(5,1),"1/2","The slope is the expected number of trials.",
  "The mean number of failures is ~(1-p)/p~. Adding one gives ~1/p~.",
  "Solving ~1/p=2~ gives ~p=1/2~.");

section("Reconstruct three probabilities",undefined,10,[16,17,19],
  "If ~G(t)=c+at+bt^2~, three equations are available from the total probability, mean m and variance v. They give ~c+a+b=1~, ~a+2b=m~ and ~2b=v+m^2-m~. Solve for b first, then a and c. Reject any negative coefficient.",
  ["A ticket counter","For mean 0.8 and variance 0.76 we get ~2b=0.76+0.64-0.8=0.6~. Hence ~b=0.3~, ~a=0.8-0.6=0.2~ and ~c=0.5~. All three probabilities are non-negative, sum to one and reproduce the given moments."]);
ask("Undo the variance formula","A count takes only 0, 1 and 2, with mean 0.8 and variance 0.76. Find ~G''(1)~.",
  d,start(3,0),0.6,"Rearrange the identity for variance.",
  "The second raw moment is ~0.76+0.8^2=1.4~.",
  "Subtract the mean to get ~1.4-0.8=0.6~.");
ask("Use the factor of two","A count takes values in 0, 1 and 2. The second PGF derivative at one is 0.6. Find the probability of two.",
  d,start(3,0),0.3,"Only the quadratic term survives two differentiations.",
  "If its coefficient is b, then ~G''(1)=2b~.",
  "Thus ~b=0.6/2=0.3~.");
ask("Complete the probability vector","The PGF ~c+at+0.3t^2~ has mean 0.8. Find c and a in this order.",
  d,start(3,0),[0.5,0.2],"Use the mean before normalising.",
  "The first derivative at one gives ~a+0.6=0.8~, so ~a=0.2~.",
  "The remaining mass is ~c=1-0.2-0.3=0.5~.","ordered");
ask("Change the mean constraint","A count on 0, 1 and 2 has mean 1.2 and variance 0.36. Find the three probabilities in increasing order of outcome.",
  d,start(3,1),[0.1,0.6,0.3],"Calculate the second derivative at one first.",
  "The coefficient at two is ~(0.36+1.44-1.2)/2=0.3~.",
  "The mass at one is ~1.2-0.6=0.6~, leaving 0.1 at zero.","ordered");
ask("Reject impossible data","A count on 0, 1 and 2 is reported to have mean 1.2 and probability 0.1 at two. What value of c, the constant coefficient, is forced by these claims?",
  d,start(1,1),-0.1,"Enforce the mean and total even if the result is impossible.",
  "The coefficient at one must be ~1.2-2(0.1)=1~.",
  "Then ~c=1-1-0.1=-0.1~. This is negative, so the claims are inconsistent.");

section("Vary the spread at a fixed mean",undefined,12,[21,22,24,26],
  "Give each endpoint ~2-d~ and ~2+d~ probability w, leaving ~1-2w~ at two. The expected count is two by symmetry. Its variance is ~2wd^2~ by summing squared deviations. Compare this with ~G''(1)+2-4~ and use either method to check the other.",
  ["Same centre, new spread","With ~w=1/4~, the distribution on 1, 2 and 3 has variance ~2(1/4)(1)^2=1/2~. Moving the outer mass to 0 and 4 makes the variance ~2(1/4)(2)^2=2~. The second derivative at one increases from 2.5 to 4."]);
ask("Use symmetry first","A count equals one or three with probability one quarter each and equals two otherwise. Find its mean.",
  e,start(4,0),2,"The outer counts are equally far from the centre.",
  "The two outer deviations cancel in expectation.",
  "The mean remains two.");
ask("Recover the second derivative","For ~G(t)=(t+2t^2+t^3)/4~, calculate ~G''(1)~.",
  e,start(4,0),2.5,"The linear term disappears on the second differentiation.",
  "The second derivative is ~(4+6t)/4~.",
  "At one we obtain ~10/4=2.5~.");
ask("Double the distance","With the same positive probability w at each of two symmetric endpoints, their distances from the mean double. By what factor does the variance change if all remaining mass is at the mean?",
  e,start(4,1),4,"Each squared deviation changes by the same factor.",
  "The old variance is ~2wd^2~. The new variance is ~2w(2d)^2~.",
  "Dividing gives a factor of four.");
ask("Identify an endpoint weight","A count takes 0, 2 and 4 with equal probabilities w at 0 and 4. If the variance is two, find w.",
  e,start(4,1),"1/4","Use the two squared distances from two.",
  "Each endpoint contributes ~4w~ to the variance.",
  "Solving ~8w=2~ gives ~w=1/4~.");
ask("Resolve a constant count","A count always equals two. Find the second derivative at one and the variance in that order.",
  e,start(0,1),[2,0],"The PGF is a single square.",
  "We have ~G(t)=t^2~, so ~G'(1)=2~ and ~G''(1)=2~.",
  "The variance is ~2+2-4=0~ even though the second derivative is positive.","ordered");
ask("Reach the greatest spread","A count has PGF ~w+(1-2w)t^2+wt^4~. What is the largest possible variance?",
  e,start(8,1),4,"Non-negative probabilities impose an upper bound on w.",
  "Since ~1-2w\\ge0~, we have ~w\\le1/2~.",
  "The variance ~8w~ is largest at ~w=1/2~, giving four.");
ask("Distinguish raw and factorial moments","A count has mean two and variance three. Find ~\\mathrm E(X^2)~ and ~G''(1)~ in that order.",
  e,start(6,1),[7,5],"Add the squared mean before converting to a factorial moment.",
  "The second raw moment is ~3+2^2=7~.",
  "Subtract the mean to give ~G''(1)=7-2=5~.","ordered");

section("Verify an inverse solution",undefined,7,[28,29,30],
  "A recovered probability must lie between zero and one. Check normalisation and recompute both derivatives to test a proposed solution. For a known distribution you can also compare with an independent variance identity.",
  ["Check the Poisson identity","The PGF ~G(t)=e^{\\lambda(t-1)}~ gives ~G'=\\lambda G~ and ~G''=\\lambda^2G~. Since ~G(1)=1~, the variance is ~\\lambda^2+\\lambda-\\lambda^2=\\lambda~, equal to the mean."]);
ask("Exit · identify the highest coefficient","For a count with ~G(t)=c+at+bt^2~, mean 1.2 and variance 0.56, find b.",
  d,start(4,1),0.4,"Express twice b in terms of both moments.",
  "We have ~2b=0.56+1.44-1.2=0.8~.",
  "Divide by two to get ~b=0.4~.");
ask("Exit · check normalisation","A count with mean 1.2 has PGF ~c+at+0.4t^2~. Find ~P(X=0)~.",
  d,start(4,1),0.2,"Use the mean to find a.",
  "We need ~a+0.8=1.2~, so ~a=0.4~.",
  "Thus the probability of zero is ~c=1-0.4-0.4=0.2~.");
ask("Exit · verify independently","A ticket count has probabilities 0.2, 0.4 and 0.4 at 0, 1 and 2. Use squared deviations from 1.2 to find the variance.",
  d,start(4,1),0.56,"Weight each squared deviation by its probability.",
  "The terms are ~0.2(1.2)^2+0.4(0.2)^2+0.4(0.8)^2~.",
  "Their sum is ~0.288+0.016+0.256=0.56~.");

export const fsPgfMomentsDeck=assemble(advancedLessons.find(l=>l.id==="fsPgfMoments")!,groups,cards,{model:a,seed:start(8,0)},{
  hook:"Why can a second derivative be positive even when a count has no variation at all?",
  objective:"Use PGF derivatives to calculate moments, recover parameters and reject impossible probability laws.",
  success:"I can explain the second factorial moment, calculate variance and verify a reconstructed distribution independently.",
  codes:"9231 Further Probability & Statistics · 4.5 Probability generating functions · Mean and variance",
  homework:"A count has PGF ~c+at+bt^2~, mean 0.9 and variance 0.49. Recover the three coefficients. Check the variance using squared deviations. Decide whether variance 1.09 could occur at that mean on the same support, giving a reason.",
  examples,notes:[
    ["First derivative","Its value at one gives the expected count."],
    ["Second derivative","Its value at one gives the expectation of the count times one less than the count."],
    ["Variance","Add the mean to the second factorial moment and subtract the squared mean."],
    ["Feasibility","Check every coefficient as well as their sum."],
    ["Independent check","Weight each squared deviation from the mean by its probability."]
  ]
});
