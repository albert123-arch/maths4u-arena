import {advancedLessons} from "./public-advanced-lessons";
import type {S2InfiniteIntervalModel} from "./public-s2-densities-on-an-infinite-interval-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2InfiniteIntervalModel>();
const a="s2InfiniteIntervalLimit",b="s2InfiniteIntervalTails",c="s2InfiniteIntervalQuantile",d="s2InfiniteIntervalMoment",e="s2InfiniteIntervalDecay";
const start=(...v:number[])=>[...v,0];

section("Extend the upper bound",undefined,10,[1,2,4],
  "A density can extend forever and still have total area one. Replace infinity by a finite upper bound b, integrate, then take the limit as ~b\\to\\infty~. Always check the lower endpoint and non-negativity. Each density here is zero outside its stated interval.",
  ["A window that keeps growing","A signal has density ~k/x^2~ for ~x\\ge 2~. Its area up to b is ~k(1/2-1/b)~. The limiting area is ~k/2~, so ~k=2~. Stopping at 10 would only capture ~2(1/2-1/10)=4/5~ of the probability."]);
ask("One over a square","For ~f(x)=1/x^2~ on ~x\\ge1~, what is the area from 1 to ~b>1~?",
  a,start(0,0,0),"~1-1/b~","Start with the antiderivative of an inverse square.",
  "Evaluate ~[-1/x]_1^b~ by subtracting the lower value.",
  "This gives ~1-1/b~, which increases towards 1.",["~1/b~","~1-1/b~","~1+1/b~"]);
ask("Inverse cubes","Find k if ~k/x^3~ is a density for ~x\\ge1~.",
  a,start(4,1,0),2,"Require unit area over the whole interval.",
  "Integrating to b gives ~[-k/(2x^2)]_1^b=k(1-1/b^2)/2~.",
  "As b increases without bound the area tends to ~k/2~. Hence ~k=2~.");
ask("A later starting point","Find k if ~k/x^3~ is a density from 2 to infinity.",
  a,start(8,1,1),8,"The lower boundary changes the value of the integral.",
  "At the upper limit ~-k/(2x^2)~ tends to zero. At the lower boundary it equals ~-k/8~.",
  "The difference is ~k/8=1~, giving ~k=8~.");
ask("Recover the start","A random variable has density ~7/x^2~ on ~x\\ge a~ for positive a. Determine a.",
  a,start(12,0,1),7,"The total area fixes the unknown lower endpoint.",
  "From a to b the integral is ~7/a-7/b~.",
  "The limiting area gives ~7/a=1~, so ~a=7~.");
ask("A tempting shape","Can a positive multiple of ~1/x~ on ~x\\ge1~ be a density?",
  a,start(16,0,0),"No, the integral grows without bound","A decreasing height alone does not guarantee finite area.",
  "For a positive multiplier k the area to b is ~k\\ln b~.",
  "This grows without bound for every such k, so the area cannot be one.",["Yes, take the multiplier 1","Yes, take a smaller positive multiplier","No, the integral grows without bound"]);

section("Work from the upper tail",undefined,10,[6,7,9,10],
  "Integrate from a threshold to infinity to get the probability above it. To find the probability between two thresholds, subtract the smaller upper tail from the larger one. Only integrate over values the variable can take.",
  ["A load above a threshold","A load X has density ~3/x^4~ for ~x\\ge1~. For ~t\\ge1~, area beyond t is ~[-1/x^3]_t^\\infty=1/t^3~. Thus ~P(2<X<4)=1/8-1/64=7/64~. This is smaller than the full tail beyond 2."]);
ask("Remaining area","For density ~2/x^3~ on ~x\\ge1~, find ~P(X>3)~.",
  b,start(0,0,0),"1/9","Integrate from 3 towards infinity.",
  "The antiderivative is ~-1/x^2~. Its limiting value is zero.",
  "The area is ~0-(-1/9)=1/9~.");
ask("Between two levels","With density ~2/x^3~ for ~x\\ge1~, find ~P(2<X<3)~.",
  b,start(4,0,0),"5/36","Compare the two upper tails.",
  "Integration gives tail area ~1/t^2~ for ~t\\ge1~.",
  "Subtract to obtain ~1/4-1/9=5/36~.");
ask("Clip to the support","Given density ~3/x^4~ for ~x\\ge1~, calculate ~P(0.5<X<2)~.",
  b,start(2,1,1),"7/8","There is no density below 1.",
  "The required area is ~[-1/x^3]_1^2~.",
  "It equals ~1-1/8=7/8~.");
ask("Given an exceedance","A sensor value has density ~3/x^4~ for ~x\\ge1~. Given that it exceeds 2, find the probability that it exceeds 4.",
  b,start(4,1,1),"1/8","Divide the common area by the area of the given event.",
  "Integration gives ~P(X>4)=1/64~ and ~P(X>2)=1/8~. Exceeding 4 implies exceeding 2.",
  "The conditional probability is ~(1/64)/(1/8)=1/8~.");
ask("Double the threshold","For density ~2/x^3~ for ~x\\ge1~, what fraction of the area above ~t\\ge1~ is above ~2t~?",
  b,start(8,0,1),"1/4","Write both probabilities using the same t.",
  "Integrating gives upper tails ~1/t^2~ and ~1/(2t)^2~.",
  "Dividing the second by the first cancels ~t^2~, leaving ~1/4~.");

section("Locate a percentile using area",undefined,11,[11,12,14,15],
  "The p fraction below a percentile leaves ~1-p~ above it. On an infinite interval it is often easier to set the upper tail equal to that remainder. Keep only a root that belongs to the support.",
  ["An upper quartile","For density ~8/x^3~ from 2 onwards, the upper tail at t is ~4/t^2~. To leave one quarter above the cut, set ~4/t^2=1/4~. Hence ~t^2=16~ and the upper quartile is 4. The negative root is outside the interval."]);
ask("A half-area cut","For density ~1/x^2~ from 1 onwards, find the median.",
  c,start(0,0,0),2,"Half the total area lies beyond the median.",
  "Integrating from m to infinity gives ~1/m~.",
  "Setting ~1/m=1/2~ gives ~m=2~.");
ask("The highest tenth","A delay has density ~1/x^2~ from 1 minute onwards. Find the 90th percentile in minutes.",
  c,start(16,0,1),10,"The upper 10 percent lasts longer than the cut.",
  "The area beyond t is ~1/t~. Solve ~1/t=0.1~.",
  "The cut is 10 minutes, with 90 percent below it.");
ask("A square in the tail","For ~2/x^3~ on ~x\\ge1~, determine the upper quartile.",
  c,start(13,1,0),2,"Set the tail area to one quarter.",
  "Integrate from q to infinity to obtain ~1/q^2=1/4~.",
  "Since ~q\\ge1~, the required root is 2.");
ask("A median to three places","A duration has density ~2/x^3~ for ~x\\ge1~ hours. Find the median in hours to 3 decimal places.",
  c,start(8,1,1),1.414,"Use the area above the unknown median.",
  "Integration gives ~1/m^2=1/2~, so ~m^2=2~.",
  "The positive root is ~\\sqrt{2}\\approx1.414~ hours.");
ask("Identify the percentile","For density ~1/x^2~ from 1 onwards, what percentage lies below 5? Enter a number from 0 to 100.",
  c,start(14,0,1),80,"Find the upper tail before converting to a percentage.",
  "Above 5 the area is ~[-1/x]_5^\\infty=1/5~.",
  "Below 5 it is ~4/5~, which gives 80 percent.");

section("Check the weighted integrals",undefined,10,[16,17,19],
  "Form ~xf(x)~ for the mean and ~x^2f(x)~ for the second raw moment. Test each integral separately. For an inverse power ~1/x^r~ on ~x\\ge1~, a finite area requires ~r>1~. A valid density need not have a finite mean or variance.",
  ["Same area, different behaviour","The density ~2/x^3~ on ~x\\ge1~ has total area one. Its mean is ~\\int_1^\\infty 2/x^2\\,dx=2~. The second moment up to b is ~\\int_1^b 2/x\\,dx=2\\ln b~, which grows without bound. The variance is therefore not finite."]);
ask("Finite mean","Calculate ~E(X)~ for density ~3/x^4~ from 1 onwards.",
  d,start(0,0,0),"3/2","Multiply by x before integrating.",
  "The mean is the integral of ~3/x^3~ from 1 to infinity.",
  "Evaluating ~[-3/(2x^2)]_1^\\infty~ gives ~3/2~.");
ask("Finite second moment","For density ~3/x^4~ from 1 onwards, find ~E(X^2)~.",
  d,start(4,0,1),3,"Two powers of x cancel.",
  "The weighted density becomes ~3/x^2~.",
  "The integral is ~[-3/x]_1^\\infty=3~.");
ask("Compare the two moments","Find the variance for density ~3/x^4~ on ~x\\ge1~.",
  d,start(12,0,0),"3/4","Keep the mean exact before squaring.",
  "Integrating ~3/x^3~ and ~3/x^2~ gives ~E(X)=3/2~ and ~E(X^2)=3~.",
  "Subtract to get ~3-(3/2)^2=3/4~.");
ask("Does the integral settle?","Which expression gives the second moment integral up to b for density ~2/x^3~ from 1 onwards?",
  d,start(8,1,1),"~2\\ln b~","Compare the powers after multiplying by ~x^2~.",
  "The integrand is ~2/x~, whose antiderivative is ~2\\ln x~.",
  "At 1 the logarithm is zero, leaving ~2\\ln b~ at the upper bound.",["~2\\ln b~","~2-2/b~","~1-1/b^2~"]);
ask("A larger minimum","A load has density ~24/x^4~ from 2 onwards. Calculate its mean.",
  d,start(16,0,1),3,"Apply the correct lower bound to the first moment.",
  "Integrate ~24/x^3~ with antiderivative ~-12/x^2~.",
  "The upper contribution tends to zero and the lower contribution is ~-3~, giving a mean of 3.");

section("Try a different tail shape",undefined,12,[21,22,24,26],
  "For ~r>0~, the function ~re^{-rx}~ on ~x\\ge0~ is a density. Its antiderivative is ~-e^{-rx}~, which tends to zero as x increases. Use the same area reasoning for a fixed interval, a waiting time longer than t or a given percentile.",
  ["A machine starts up","A start-up time T in seconds has density ~2e^{-2t}~ from zero onwards. Integrating from a to infinity gives ~e^{-2a}~. A median m satisfies ~e^{-2m}=1/2~, so ~m=(\\ln 2)/2\\approx0.347~ seconds. Compare this with the mean of 0.5 seconds obtained by integration by parts."]);
ask("Unit area for a decay curve","Determine k so that ~ke^{-3x}~ for ~x\\ge0~ is a density.",
  e,start(0,0,0),3,"The exponent affects the factor in the antiderivative.",
  "Integration gives ~[-ke^{-3x}/3]_0^\\infty=k/3~.",
  "Unit area requires ~k=3~.");
ask("A long wait","A waiting time T in seconds has density ~2e^{-2t}~ for ~t\\ge0~. Find ~P(T>1.5)~ to 4 decimal places.",
  e,start(6,1,1),"0.0498","Evaluate the tail at 1.5.",
  "The integral of ~2e^{-2t}~ from 1.5 to infinity equals ~e^{-3}~.",
  "This gives ~0.0498~ to four decimal places.","precision");
ask("An early arrival","For a time T with density ~e^{-t}~ from zero onwards, find ~P(T<1)~ to 4 decimal places.",
  e,start(4,0,0),"0.6321","Subtract the upper tail from one.",
  "Integration up to 1 gives ~[-e^{-t}]_0^1=1-e^{-1}~.",
  "The probability is ~0.6321~.","precision");
ask("Inside the observation window","A lifetime X has density ~e^{-x}~ for ~x\\ge0~. Find ~P(1<X<3)~ to 4 decimal places.",
  e,start(12,0,1),"0.3181","Use two finite limits.",
  "The integral is ~[-e^{-x}]_1^3=e^{-1}-e^{-3}~.",
  "This gives ~0.3181~.","precision");
ask("Set a warning threshold","Under density ~e^{-x}~ on ~x\\ge0~, find the upper quartile to 3 decimal places.",
  e,start(8,0,1),1.386,"Leave probability 0.25 above the threshold.",
  "Solving ~e^{-q}=1/4~ by taking natural logs gives ~q=\\ln 4~.",
  "The positive threshold is ~1.386~ to three decimal places.");
ask("Set a rate","A time T has density ~re^{-rt}~ from zero onwards, with r positive. If ~P(T>1)=e^{-4}~, calculate r.",
  e,start(4,1,0),4,"Write the tail at time 1 in terms of r.",
  "Integration gives ~[-e^{-rt}]_1^\\infty=e^{-r}~.",
  "Equal exponents give ~-r=-4~, so ~r=4~.");
ask("Include an observed wait","For density ~2e^{-2t}~ from zero onwards, find ~P(T>2\\mid T>1)~ to 4 decimal places.",
  e,start(8,1,1),"0.1353","Use a ratio of tail probabilities.",
  "Integrating gives the ratio ~e^{-4}/e^{-2}=e^{-2}~.",
  "The chance of a further second of waiting is ~0.1353~.","precision");

section("Exit check",undefined,7,[28,29,30],
  "Identify the support, integrate to a finite endpoint first and state what happens as that endpoint grows. Decide whether the question asks for area, a cut or a weighted area.",
  ["Three checks on one curve","For density ~4/x^5~ from 1 onwards, integration gives area ~1-1/b^4~ up to b, so total area is one. The chance of a value above 2 is ~1/16~. The mean instead uses ~4/x^4~, which integrates to ~4/3~ over the full interval."]);
ask("Exit · unit area","What positive value of k makes ~k/x^4~ a density on ~x\\ge1~?",
  a,start(6,1,0),3,"Integrate before setting the area to one.",
  "The area to b is ~k(1-1/b^3)/3~.",
  "The limiting area is ~k/3~, so ~k=3~.");
ask("Exit · a cut from a tail","For density ~3/x^4~ starting at 1, find the cut with exactly ~1/27~ of the area above it.",
  c,start(8,1,1),3,"Write the upper tail at an unknown t.",
  "Integration gives ~1/t^3=1/27~.",
  "The supported solution of ~t^3=27~ is 3.");
ask("Exit · second raw moment","For density ~4/x^5~ from 1 onwards, find ~E(X^2)~.",
  d,start(12,0,1),2,"Begin with the square-weighted curve.",
  "Multiplication by ~x^2~ gives ~4/x^3~.",
  "Its integral is ~[-2/x^2]_1^\\infty=2~.");

export const s2InfiniteIntervalDeck=assemble(advancedLessons.find(l=>l.id==="s2InfiniteInterval")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a curve reach forever and still enclose just one unit of area?",
  objective:"Use limiting areas to find probabilities, percentiles and moments on a single unbounded interval.",
  success:"I can explain which tail is needed, justify the limiting value and check whether each moment is finite.",
  codes:"9709 Probability & Statistics 2 · 6.3 · Continuous random variables",
  homework:"A variable X has density ~k/x^4~ for ~x\\ge3~ and zero elsewhere. Find k. Calculate the probability that X exceeds 6. Find the mean and variance by integrating the two weighted curves.",
  examples,notes:[
    ["Limit","Replace infinity by b, integrate and let ~b\\to\\infty~."],
    ["Support","Start at the actual lower endpoint of the density."],
    ["Tail","Subtract the upper tail at the larger cut from that at the smaller cut."],
    ["Percentile","A left area p leaves an upper tail of ~1-p~."],
    ["Moments","Check that both weighted integrals converge before using the variance formula."]
  ]
});
