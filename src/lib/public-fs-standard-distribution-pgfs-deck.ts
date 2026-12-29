import {advancedLessons} from "./public-advanced-lessons";
import type {FSPgfStandardModel} from "./public-fs-standard-distribution-pgfs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSPgfStandardModel>();
const a="fsPgfUniform",b="fsPgfBinomial",c="fsPgfGeometric",d="fsPgfPoisson",e="fsPgfContrast";
const start=(...v:number[])=>[...v,0];

section("Add a finite row of equal weights",undefined,10,[1,2,4],
  "For n equally likely consecutive integers starting at a, the PGF is ~G(t)=(t^a+\\cdots+t^{a+n-1})/n~. Multiply the sum by ~1-t~. The middle terms cancel, giving ~G(t)=t^a(1-t^n)/(n(1-t))~ when ~t\\ne1~. At one use the original sum.",
  ["Four equally likely lockers","A key opens locker 0, 1, 2 or 3 with equal probability. Its label has PGF ~(1+t+t^2+t^3)/4~. Renumbering the lockers 2 to 5 multiplies this by ~t^2~. The probability of label two remains ~1/4~, but label zero disappears."]);
ask("Index the equal terms","A key is equally likely to open any of lockers 0, 1, 2 and 3. Find the coefficient of ~t^2~ in the PGF of its locker number.",
  a,start(4,0),"1/4","Associate one term with each label.",
  "There are four equally likely labels.",
  "Only label two contributes to the square, so its coefficient is ~1/4~.");
ask("Move the first label","A locker label is uniform on 0 to 3 inclusive. Every label increases by two. Which operation gives the new PGF from the old PGF?",
  a,start(4,1),"Multiply by the square of t","Check the contribution of the original zero label.",
  "Each exponent r becomes ~r+2~.",
  "Since ~t^{r+2}=t^2t^r~, every term acquires the factor ~t^2~.",["Add two","Square the PGF","Multiply by the square of t","Replace t by twice t"]);
ask("Count both endpoints","A display selects an integer uniformly from 2 to 7 inclusive. Write its PGF as ~t^2(1-t^n)/(n(1-t))~ for ~t\\ne1~. Find n.",
  a,start(6,1),6,"Write down the smallest and largest powers.",
  "There are ~7-2+1~ powers.",
  "The six equally likely values give ~n=6~.");
ask("Resolve a missing value","For ~t\\ne1~ a PGF is ~G(t)=t^2(1-t^6)/(6(1-t))~. What value completes the function at one?",
  a,start(6,1),1,"Cancel the factor before substituting.",
  "The quotient of the two differences is ~1+t+\\cdots+t^5~.",
  "At one the six terms add to six. Dividing by six gives one.");
ask("Read a finite range","A count has PGF ~(1-t^5)/(5(1-t))~ away from one. Find the probability of a value strictly greater than two.",
  a,start(5,0),"2/5","Expand the finite geometric sum.",
  "The powers are zero through four with equal weights.",
  "Only three and four qualify, giving ~2/5~.");

section("Recognise a binomial expansion",undefined,10,[6,7,9,10],
  "For n independent trials with fixed success probability p, let ~q=1-p~. Exactly r successes contribute ~\\binom nr p^r q^{n-r}t^r~. Summing and applying the binomial theorem gives ~G(t)=(q+pt)^n~. The zero count occurs if all trials fail.",
  ["Four independent scans","Each scan detects a mark with probability ~1/4~. The number of detections has PGF ~((3+t)/4)^4~. For two detections, choose two scans in six ways, giving ~6(1/4)^2(3/4)^2=27/128~."]);
ask("Reconstruct trial parameters","A PGF is ~((3+t)/4)^4~. Give the number of trials and the success probability in that order.",
  b,start(4,0),[4,.25],"Read the power outside and the coefficient of t inside.",
  "The fourth power gives four trials.",
  "The linear factor is ~3/4+t/4~, so each trial succeeds with probability ~1/4~.","ordered");
ask("Find the probability of no detections","Four independent scans each detect a mark with probability ~1/4~. Find the constant term in the PGF of the number of detections.",
  b,start(4,0),"81/256","A constant results from four failures.",
  "Each failure contributes ~3/4~.",
  "The product is ~(3/4)^4=81/256~.");
ask("Choose the correct factors","Find the coefficient of ~t^2~ in ~((3+t)/4)^4~.",
  b,start(4,0),"27/128","Choose two of four factors to supply t.",
  "There are ~\\binom42=6~ ways, each weighted by ~(1/4)^2(3/4)^2~.",
  "Together these give ~54/256=27/128~.");
ask("Swap success and failure","Four independent scans have success probability ~3/4~ instead of ~1/4~. Calculate the new probability of exactly two successes.",
  b,start(4,1),"27/128","The event requires two successes and two failures.",
  "Swapping p and q leaves ~6p^2q^2~ unchanged.",
  "It equals ~6(3/4)^2(1/4)^2=27/128~.");
ask("Recover p from the last term","A binomial PGF has degree three and leading coefficient ~27/64~. Find the success probability.",
  b,start(3,1),"3/4","The highest count requires every trial to succeed.",
  "The coefficient of ~t^3~ is ~p^3~.",
  "The positive cube root of ~27/64~ is ~3/4~.");

section("Specify what the waiting time counts",undefined,11,[11,12,14,15],
  "Repeated independent attempts succeed with probability ~p~ and fail with probability ~q=1-p~, with ~0<p<1~. The first success on trial r has probability ~q^{r-1}p~. Summing ~pt(1+qt+(qt)^2+\\cdots)~ gives ~G_T(t)=pt/(1-qt)~ for ~\\lvert qt\\rvert<1~. Counting failures F instead removes one power of t, giving ~G_F(t)=p/(1-qt)~.",
  ["A lock opens on the first successful signal","Each signal succeeds with probability 0.4. An immediate opening takes one signal and zero failures. Thus ~G_T(t)=2t/(5-3t)~ and ~G_F(t)=2/(5-3t)~. The event ~T=3~ is the same as ~F=2~, with probability ~0.6^2(0.4)=0.144~."]);
ask("Name the waiting variable","Repeated independent signals succeed with probability 0.4. Which count has PGF ~2t/(5-3t)~?",
  c,start(4,0),"Trials through the first success","Inspect the smallest positive term and the ratio.",
  "The smallest exponent is one, and the coefficient there is 0.4.",
  "The series has ratio ~0.6t~, as required for the number of trials through the first success.",["Trials through the first success","Failures before the first success","Successes in five trials","Trials after the first success until the second failure"]);
ask("Allow immediate success","Let F count failures before the first success in independent trials with success probability 0.4. Find ~G_F(0)~.",
  c,start(4,1),0.4,"What does zero failures mean?",
  "The first trial must succeed.",
  "Its probability is 0.4, the constant coefficient.");
ask("Recover a probability from a ratio","For a trial count with PGF ~pt/(1-qt)~ the ratio of consecutive positive coefficients is 0.6. Find the probability of first success on trial three.",
  c,start(4,0),0.144,"The ratio is the failure probability q.",
  "Success has probability 0.4. Two failures must precede it.",
  "The result is ~0.6^2\\times0.4=0.144~.");
ask("Change the counting rule","A lock opens on the first successful signal. Let T count signals sent and F count failed signals. Which relation between the PGFs always holds?",
  c,start(4,1),"The PGF of T is t times the PGF of F","Write T in terms of F.",
  "Every attempt sequence ends with one success, so ~T=F+1~.",
  "Taking expectations of ~t^T=t\\,t^F~ gives ~G_T(t)=tG_F(t)~.",["They are equal","The PGF of T is t times the PGF of F","The PGF of F is t times the PGF of T","The PGF of T is one plus the PGF of F"]);
ask("Account for unseen terms","A trial count has PGF ~t/(2-t)~. The chart stops at power seven. Find the total probability of all higher powers.",
  c,start(5,0),"1/128","A wait of eight or more trials requires seven initial failures.",
  "Here ~p=q=1/2~. Trial eight is unrestricted.",
  "The tail is ~q^7=1/128~.");

section("Identify the Poisson exponential",undefined,10,[16,17,19],
  "A Poisson count with mean ~\\lambda>0~ has probability ~e^{-\\lambda}\\lambda^r/r!~ at each non-negative integer r. Summing ~e^{-\\lambda}(\\lambda t)^r/r!~ over r gives ~e^{-\\lambda}e^{\\lambda t}=e^{\\lambda(t-1)}~ by the exponential series.",
  ["Pulses in a time window","Pulses follow a constant-rate Poisson process with mean 1.5 pulses per minute. For one minute ~G(t)=e^{1.5(t-1)}~. The coefficients at zero and one are ~e^{-1.5}~ and ~1.5e^{-1.5}~. For two minutes the mean is three."]);
ask("Read a Poisson parameter","The count of pulses has PGF ~\\exp((3t-3)/2)~. Find the Poisson mean.",
  d,start(3,0),1.5,"Write the exponent as a multiple of ~t-1~.",
  "Factoring gives ~3(t-1)/2~.",
  "The multiplier is ~\\lambda=3/2~.");
ask("Evaluate the empty window","A Poisson count has mean 1.5. Give the probability of no events to four decimal places.",
  d,start(3,0),"0.2231","Evaluate the exponential PGF at zero.",
  "The constant term is ~e^{-1.5}~.",
  "This is ~0.223130\\ldots~, giving 0.2231.","precision");
ask("Compare adjacent coefficients","A Poisson PGF has mean 1.5. Calculate the coefficient at power two divided by the coefficient at power one.",
  d,start(3,0),"3/4","Keep the factorial in the quadratic coefficient.",
  "The ratio is ~(\\lambda^2/2!)/\\lambda~ after cancelling the common exponential.",
  "With ~\\lambda=1.5~ this is ~1.5/2=3/4~.");
ask("Extend the window","A Poisson process of constant rate has one-minute PGF ~e^{1.5(t-1)}~. Find the probability of one pulse in two minutes to four decimal places.",
  d,start(3,1),"0.1494","Use the mean for the entire two-minute interval.",
  "The new mean is three, so the coefficient of t is ~3e^{-3}~.",
  "The value ~0.149361\\ldots~ rounds to 0.1494.","precision");
ask("Complete an exponential","A PGF has the form ~e^{3t+c}~ for real c. Find c.",
  d,start(6,0),-3,"Normalise at one.",
  "At ~t=1~ the exponential must have value one.",
  "Its real exponent is zero, so ~3+c=0~ and ~c=-3~.");

section("Distinguish distributions by their structure",undefined,12,[21,22,24,26],
  "Examine the support first. A polynomial has bounded support. Equal consecutive coefficients suggest a uniform law. The binomial expansion generally has varying coefficients. For infinite support compare consecutive terms. A geometric law has a constant ratio, and the Poisson ratio from r to ~r+1~ is ~\\lambda/(r+1)~.",
  ["Two counters with the same mean","A counts successes in four independent fair trials. B is a Poisson count of mean two. Each has mean two, but ~G_A(0)=1/16~ and ~G_B(0)=e^{-2}\\approx0.1353~. A cannot exceed four. B can."]);
ask("Evaluate the finite counter","For four independent fair trials, evaluate the PGF of the number of successes at zero.",
  e,start(4,0),"1/16","Zero selects the constant term.",
  "The PGF is ~((1+t)/2)^4~.",
  "At zero this gives ~(1/2)^4=1/16~.");
ask("Compare empty counts","A counts successes in four independent fair trials and B is Poisson with mean two. Which has a higher probability of zero?",
  e,start(4,1),"B","Calculate the constant coefficients.",
  "The probabilities are ~1/16=0.0625~ and ~e^{-2}\\approx0.1353~.",
  "The Poisson count B has the larger probability of zero.",["A","B","Both are equal","The means must be different to compare"]);
ask("Test for a misleading match","The binomial and Poisson PGFs agree at one. Which conclusion follows from just this agreement and the fact they are PGFs?",
  e,start(8,0),"Each total probability equals one","Recall what happens to each power of t at one.",
  "Substitution at one adds all probabilities.",
  "Normalisation is common to both laws regardless of their supports or moments.",["The zero probabilities agree","The supports agree","Each total probability equals one","The variances agree"]);
ask("Evaluate at a new input","Find the exact value of ~((1+t)/2)^4~ at ~t=1/2~.",
  e,start(6,0),"81/256","Compute the base first.",
  "The base is ~(1+1/2)/2=3/4~.",
  "Raising to the fourth power gives ~81/256~.");
ask("Compare at the same input","Evaluate the PGF of a Poisson count with mean two at ~t=1/2~ to four decimal places.",
  e,start(6,1),"0.3679","Substitute into the entire exponent.",
  "The exponent is ~2(1/2-1)=-1~.",
  "The value ~e^{-1}=0.367879\\ldots~ rounds to 0.3679.","precision");
ask("Distinguish the possible counts","Which model allows more than four events with positive probability?",
  e,start(8,1),"Poisson with mean two","Check each upper endpoint.",
  "The last three counts cannot exceed four.",
  "A Poisson count has a positive probability at five and at every larger integer.",["Poisson with mean two","Successes in four fair trials","Uniform on zero to four","The smaller of two counts bounded by four"]);
ask("Use a constant ratio","A count has positive coefficients at every non-negative integer power, with each coefficient half the previous one. Find the constant term.",
  c,start(5,1),"1/2","Sum an infinite geometric progression.",
  "If the constant is c the total probability is ~c/(1-1/2)~.",
  "Set this equal to one to obtain ~c=1/2~.");

section("Check an unfamiliar expression",undefined,7,[28,29,30],
  "Simplify the expression, identify the first non-zero power and verify the value at one. A match must explain both the coefficients and the support. Test an interpretation using a particular small count.",
  ["A shifted waiting time","A counter has PGF ~3/(5-2t)~. Dividing by five gives ~0.6/(1-0.4t)~. The constant coefficient 0.6 identifies failures before success. The probability of exactly one failure is ~0.4(0.6)=0.24~."]);
ask("Exit · identify a convention","For independent trials with success probability 0.6, what does ~3/(5-2t)~ generate?",
  c,start(6,1),"Failures before the first success","Look at the constant and the denominator.",
  "The series starts at zero with coefficient 0.6 and has ratio ~0.4t~.",
  "Those terms count failures before the first success.",["Number of trials through the first success","Successes in five trials","Failures before the first success","Poisson arrivals of mean three"]);
ask("Exit · include the success","A count has PGF ~3t/(5-2t)~. Find the coefficient of ~t^3~.",
  c,start(6,0),0.096,"The linear power is already supplied by the numerator.",
  "Two further powers require two factors of ~0.4t~.",
  "The coefficient is ~0.6(0.4)^2=0.096~.");
ask("Exit · verify a range","A failure count F has PGF ~3/(5-2t)~. Find ~P(F\\le2)~.",
  c,start(6,1),0.936,"The complement needs three initial failures.",
  "The failure probability is 0.4, so ~P(F\\ge3)=0.4^3~.",
  "Hence ~P(F\\le2)=1-0.064=0.936~.");

export const fsPgfStandardDeck=assemble(advancedLessons.find(l=>l.id==="fsPgfStandard")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"Two counters each average two events. Could their chances of recording nothing be very different?",
  objective:"Derive the four standard generating functions and identify a model from its support and coefficients.",
  success:"I can recognise the four standard laws, explain their generating functions and distinguish trials from failures.",
  codes:"9231 Further Probability & Statistics · 4.5 Probability generating functions · Standard distributions",
  homework:"A badge machine succeeds independently with probability 0.3 per attempt. Derive the PGF of the number of attempts through the first success. Write the PGF for the failures instead. Compare the probability of two failures with the probability of exactly two successes in four independent attempts.",
  examples,notes:[
    ["Uniform","Count both endpoints and divide the finite sum by the number of outcomes."],
    ["Binomial","Choose the successful trials and apply the binomial theorem."],
    ["Geometric","The power of the first term tells you whether the successful attempt is counted."],
    ["Poisson","Expand the exponential and remember the factorial in every coefficient."],
    ["Support","A finite chart can show only part of an infinite distribution."]
  ]
});
