import {advancedLessons} from "./public-advanced-lessons";
import type {S2RateInferenceModel} from "./public-s2-poisson-mean-variance-and-rate-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2RateInferenceModel>();
const a="s2RateInferenceMoments",b="s2RateInferenceNext",c="s2RateInferenceApart",d="s2RateInferenceEmpty",e="s2RateInferenceRoots";
const start=(...v:number[])=>[...v,0];

section("Mean, variance and standard deviation",undefined,10,[1,2,4],
  "For ~X\\sim\\mathrm{Po}(\\lambda)~, both ~E(X)~ and ~\\operatorname{Var}(X)~ equal ~\\lambda~. The standard deviation is ~\\sqrt\\lambda~. Use these facts directly. When a standard deviation is given, square it before using the probability formula. A sample mean and a sample variance need not coincide exactly.",
  ["Recover the model from the spread","A Poisson count per tray has standard deviation 1.5. Its variance and mean are both ~1.5^2=2.25~. The probability of an empty tray is ~e^{-2.25}\\approx0.1054~. Using 1.5 as the mean would describe a different spread."]);
ask("Two equal summaries","A count follows ~\\mathrm{Po}(0.5)~. Give its expectation and variance in that order.",
  a,start(0,0,0),["1/2","1/2"],"Both facts depend on the same parameter.",
  "The stated mean is 0.5.",
  "The variance of a Poisson variable is also 0.5, so both entries are ~\\frac12~.","ordered");
ask("Recover the spread","The variance of a Poisson number of flashes is 4. Find its standard deviation.",
  a,start(7,1,0),2,"The standard deviation is non-negative.",
  "Take the square root of the variance.",
  "The result is ~\\sqrt4=2~.");
ask("From a decimal spread","A Poisson variable has standard deviation 1.5. Enter its mean as a fraction.",
  a,start(2,0,0),"9/4","Square the given value.",
  "The variance is ~(\\frac32)^2=\\frac94~.",
  "A Poisson mean equals its variance, hence ~\\lambda=\\frac94~.");
ask("A target beyond the plot","The trial means in the spread experiment end at 8.5. Which mean is needed for a Poisson standard deviation of 3?",
  a,start(15,1,1),9,"The visible end of the graph does not bound the parameter.",
  "The equation is ~\\sqrt\\lambda=3~.",
  "Squaring gives ~\\lambda=9~, just beyond the plotted interval.");
ask("Population or sample?","A sample of 40 equal windows has mean 3 and sample variance 3.2. What can be concluded from these two figures alone?",
  a,start(5,0,1),"The difference alone does not rule out a Poisson model","Decide whether the equality is a population identity.",
  "The model specifies equality of the population mean and variance.",
  "Random samples can give unequal estimates, so these figures alone do not settle the model.",["A Poisson model is impossible","The difference alone does not rule out a Poisson model","The population mean must equal 3.2"]);

section("Read a rate from neighbouring bars",undefined,10,[6,7,9,10],
  "Write ~p_k=P(X=k)~. For ~\\lambda>0~, cancellation gives ~\\frac{p_{k+1}}{p_k}=\\frac{\\lambda}{k+1}~. Hence the mean is the measured ratio multiplied by the larger count. Read which probability is on top before solving. If the probability ratio is reversed, take its reciprocal first.",
  ["Reverse the quoted comparison","In a Poisson model ~p_2=2p_3~. Thus ~p_3/p_2=\\frac12=\\lambda/3~, giving ~\\lambda=\\frac32~. The mean is 1.5 per window. The smaller bar at 3 agrees with a forward multiplier below 1."]);
ask("Interpret a multiplier","If ~p_2=\\frac34p_1~ for a Poisson variable, find the mean.",
  b,start(0,0,0),"3/2","The forward step ends at 2.",
  "Set ~\\lambda/2=\\frac34~.",
  "Multiplication by 2 gives ~\\lambda=\\frac32~.");
ask("Move from three to four","For a Poisson count, ~P(X=4)=0.75P(X=3)~. Find the variance.",
  b,start(5,1,0),3,"Recover the mean using the ratio, then use the variance identity.",
  "The ratio is ~\\lambda/4=0.75~, giving ~\\lambda=3~.",
  "Therefore the variance is 3.");
ask("A rising pair","Given that ~p_4=1.5p_3~, determine the mean and variance of the Poisson count in order.",
  b,start(11,1,1),[6,6],"Compare the fourth and third factorials.",
  "Here ~p_4/p_3=\\lambda/4=1.5~.",
  "Thus ~\\lambda=6~ and the variance also equals 6.","ordered");
ask("Reverse a statement","For a Poisson count the probability of three is twice the probability of four. Find the mean.",
  b,start(3,1,0),2,"Write the probability of four as a fraction of that of three.",
  "We have ~p_4/p_3=1/2~.",
  "Thus ~\\lambda=4\\times\\frac12=2~.");
ask("A shared peak","The probabilities of counts 3 and 4 are equal in a Poisson distribution with positive mean. Find the standard deviation.",
  b,start(7,1,0),2,"Equal positive probabilities give a ratio of 1.",
  "The ratio gives ~\\lambda/4=1~, so the mean and variance are 4.",
  "The standard deviation is 2.");

section("Skip a count without losing a factor",undefined,11,[11,12,14,15],
  "A comparison across two steps uses both multipliers. From ~p_{k+2}/p_k=\\lambda^2/[(k+1)(k+2)]~, find ~\\lambda^2~ and choose the positive square root. In a longer gap write out the sequence of factors first. Treat ~\\lambda~ as the mean for the whole window.",
  ["Find a parameter from separated counts","Suppose ~p_3=\\frac32p_1~. The missing intermediate term matters. The two factors are ~\\lambda/2~ and ~\\lambda/3~. Their product is ~\\frac32~, so ~\\lambda^2=9~. Only ~\\lambda=3~ is admissible."]);
ask("Denominator across two steps","For a Poisson variable, write ~p_3/p_1=\\lambda^2/d~. Find d.",
  c,start(0,0,0),6,"Multiply the two new factorial factors.",
  "The first ratio has denominator 2 and the second has denominator 3.",
  "Their product is ~d=2\\times3=6~.");
ask("A squared parameter","A Poisson variable satisfies ~2p_3=3p_1~ with positive mean. Find the mean.",
  c,start(5,0,1),3,"Solve for the square of the mean before taking a root.",
  "We have ~\\lambda^2/6=3/2~, hence ~\\lambda^2=9~.",
  "A mean of −3 is inadmissible. The mean is 3.");
ask("Two steps from three","Given ~p_5=0.75p_3~, find the squared mean of the Poisson variable.",
  c,start(7,1,0),15,"The larger factorial contributes 4 and 5.",
  "The relation is ~\\lambda^2/(4\\times5)=0.75~.",
  "Thus ~\\lambda^2=15~. The question asks for the square.");
ask("A non-integer mean","A Poisson model gives ~p_5=1.5p_3~. Calculate its mean to 3 decimal places.",
  c,start(9,1,1),"5.477","Use both multipliers.",
  "The equation is ~\\frac{\\lambda^2}{20}=1.5~, so ~\\lambda^2=30~.",
  "The positive root ~\\sqrt{30}=5.477225\\ldots~ gives 5.477.","precision");
ask("Recover a zero-count comparison","A Poisson distribution with positive mean has ~p_2=2p_0~. What is its mean?",
  c,start(3,0,0),2,"Cancel the common exponential.",
  "The ratio is ~\\lambda^2/2=2~.",
  "Since ~\\lambda^2=4~ and ~\\lambda>0~, the mean is 2.");

section("Take logs of the empty probability",undefined,10,[16,17,19],
  "The event of no arrivals has probability ~p_0=e^{-\\lambda}~. Thus ~\\lambda=-\\ln p_0~. If the probability of a non-empty interval is q, use ~p_0=1-q~. Divide the resulting mean by the length of the observation window to get a rate. Keep exact logarithms until the final step.",
  ["From a quiet interval to an hourly rate","In a 15-minute interval the chance of no signals is ~e^{-2}~. The mean per 15 minutes is ~-\\ln(e^{-2})=2~. There are four such windows in an hour, so the implied constant mean rate is 8 signals per hour."]);
ask("Restore the sign","For a Poisson count, ~P(X=0)=e^{-2}~. Find ~\\lambda~.",
  d,start(0,0,0),2,"Take natural logs on both sides.",
  "Since ~-\\lambda=-2~, the two negative signs cancel.",
  "The mean is 2.");
ask("Non-empty intervals","The probability that a window is non-empty is ~1-e^{-3}~. What is its Poisson variance?",
  d,start(5,1,1),3,"Subtract the given probability from 1 first.",
  "The zero probability is ~e^{-3}~, so the mean is 3.",
  "The Poisson variance equals 3.");
ask("An inverse logarithm","A Poisson count is zero with probability 0.25. Give the mean to 3 decimal places.",
  d,start(2,0,0),"1.386","Use the natural logarithm of a probability below 1.",
  "The mean is ~-\\ln(0.25)=\\ln4~.",
  "The value ~1.386294\\ldots~ rounds to 1.386.","precision");
ask("Convert a fitted mean","The chance of zero arrivals in 20 minutes is ~e^{-2}~ under a constant-rate Poisson model. Find the mean number per hour.",
  d,start(3,0,0),6,"First recover the 20-minute parameter.",
  "Taking negative natural logs gives 2 arrivals per 20 minutes on average.",
  "There are three such windows in one hour, giving hourly mean 6.");
ask("A longer observation","At a fixed mean rate, a Poisson count is zero with probability ~\\frac12~ in 5 minutes. Find the probability of zero in 15 minutes.",
  d,start(7,1,0),"1/8","The new mean is three times the previous mean.",
  "The 5-minute mean is ~\\ln2~. The 15-minute mean is ~3\\ln2~.",
  "The empty probability is ~e^{-3\\ln2}=\\frac18~.");

section("Test whether a rate is unique",undefined,12,[21,22,24,26],
  "The chance of exactly one arrival is ~f(\\lambda)=\\lambda e^{-\\lambda}~. Its derivative is ~e^{-\\lambda}(1-\\lambda)~. The graph rises to a maximum at 1 and then falls towards zero. A given positive probability below that maximum can correspond to two rates. Look for any restriction on the mean before selecting a branch.",
  ["Two plausible rates","For a target of 0.25, ~f(0.25)\\approx0.1947~ and ~f(0.5)\\approx0.3033~. The lower solution lies between those means. Also ~f(2)\\approx0.2707~ and ~f(2.25)\\approx0.2371~, so the higher solution lies between 2 and 2.25. The derivative confirms one root in each interval."]);
ask("Locate the peak","At which positive Poisson mean is the probability of exactly one arrival largest?",
  e,start(0,0,0),1,"Examine the derivative of ~\\lambda e^{-\\lambda}~.",
  "The factor ~e^{-\\lambda}~ is positive. The other factor ~1-\\lambda~ changes from positive to negative at 1.",
  "Thus the unique maximum occurs at mean 1.");
ask("Highest attainable probability","Find the maximum possible probability of exactly one arrival in a Poisson model, to 4 decimal places.",
  e,start(3,0,0),"0.3679","Evaluate the probability at its stationary maximum.",
  "The maximum is attained at ~\\lambda=1~.",
  "It equals ~e^{-1}\\approx0.3679~.","precision");
ask("Count the solutions","How many positive means give a Poisson probability of exactly one event equal to 0.32?",
  e,start(5,0,1),2,"Compare the target with the peak and the limiting heights.",
  "The curve rises from 0 to ~1/e>0.32~, then decreases to 0.",
  "Each strictly monotonic branch crosses 0.32 once, giving two solutions.");
ask("Select the upper branch","The probability of exactly one event is 0.25 and the mean exceeds 1. Which interval contains the mean?",
  e,start(9,0,0),"~2<\\lambda<2.25~","Compare values on the decreasing branch.",
  "At 2 the probability is about 0.2707. At 2.25 it is about 0.2371.",
  "The decreasing curve crosses 0.25 between these two means.",["~0.25<\\lambda<0.5~","~1<\\lambda<1.5~","~2<\\lambda<2.25~"]);
ask("A different peak","For a Poisson count with positive mean, at what mean is ~P(X=2)~ greatest?",
  e,start(7,1,0),2,"Differentiate ~\\lambda^2e^{-\\lambda}/2~ with respect to the mean.",
  "The derivative is ~\\frac12\\lambda e^{-\\lambda}(2-\\lambda)~.",
  "It changes from positive to negative at mean 2.");
ask("Reject an impossible target","How many positive Poisson means give ~P(X=2)=0.30~?",
  e,start(7,1,1),0,"Test the largest possible value first.",
  "The peak at mean 2 is ~2e^{-2}\\approx0.2707~.",
  "This is below 0.30, so there are no solutions.");
ask("Choose evidence to distinguish rates","Two means both fit the same probability of exactly two arrivals. Which additional population probability would uniquely distinguish them?",
  e,start(10,1,1),"The probability of zero arrivals","Look for a strictly monotonic function of the mean.",
  "The empty probability ~e^{-\\lambda}~ decreases strictly as the mean rises.",
  "The two means therefore have different empty probabilities. The other choices repeat the original information.",["The probability of zero arrivals","The probability of exactly two arrivals again","One minus the probability of exactly two arrivals"]);

section("Exit check",undefined,7,[28,29,30],
  "Convert the data into an equation for the parameter of a clearly defined window. Use variance, a probability ratio or a logarithm as appropriate. Check positivity and uniqueness. If a rate is requested, include the time or length unit in your interpretation.",
  ["Verify two reports of the same process","A counter reports variance 4 per window. A second report says ~p_3=p_4~. The first gives mean 4 and the second gives ~\\lambda/4=1~. The reports agree and the standard deviation is 2."]);
ask("Exit · scale the summary","A Poisson count has standard deviation 2.5 per shift. Give its mean per shift.",
  a,start(7,1,0),"25/4","Convert standard deviation to variance.",
  "The variance is ~2.5^2=6.25~.",
  "Thus the mean is ~6.25=\\frac{25}4~.");
ask("Exit · a probability ratio","For a Poisson variable with positive mean, ~p_4/p_3=1.25~. Find the mean.",
  b,start(9,1,0),5,"Use the next count, 4, in the denominator.",
  "The equation is ~\\lambda/4=1.25~.",
  "The solution is ~\\lambda=5~.");
ask("Exit · fit a daily rate","A Poisson process gives probability ~e^{-3}~ of zero events in 6 hours. Find its mean count in 24 hours at the same rate.",
  d,start(5,0,1),12,"Compare the two window lengths.",
  "The 6-hour mean is 3.",
  "Multiplying by ~24/6=4~ gives a daily mean of 12.");

export const s2RateInferenceDeck=assemble(advancedLessons.find(l=>l.id==="s2RateInference")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can two different Poisson means give the same probability of exactly one event?",
  objective:"Infer a Poisson mean from a measure of spread or an event probability, and check whether the data determine a unique rate.",
  success:"I can recover the mean, convert it to a rate and justify why a fitted value is admissible.",
  codes:"9709 Probability & Statistics 2 · 6.1 · The Poisson distribution",
  homework:"A scanner records a Poisson count in ten minutes. The probability of three is twice the probability of two. Find the mean and standard deviation for ten minutes. Find the hourly rate if it is constant. Calculate the chance of an empty five-minute interval to four decimal places.",
  examples,notes:[
    ["Spread","~E(X)=\\operatorname{Var}(X)=\\lambda~ and the standard deviation is ~\\sqrt{\\lambda}~."],
    ["Neighbours","~\\lambda=(k+1)p_{k+1}/p_k~ for positive mean."],
    ["Two steps","~\\lambda^2=(k+1)(k+2)p_{k+2}/p_k~."],
    ["No events","~\\lambda=-\\ln p_0~."],
    ["Uniqueness","A horizontal line can meet a point-probability curve twice."]
  ]
});
