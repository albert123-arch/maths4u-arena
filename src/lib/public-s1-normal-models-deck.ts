import {advancedLessons} from "./public-advanced-lessons";
import type {S1NormalModelsModel} from "./public-s1-normal-models-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1NormalModelsModel>();
const tail="s1KeepTail",strip="s1KeepBand",route="s1PathWeight",two="s1TwoReadings",count="s1TrialCounts";
const start=(...v:number[])=>[...v,0];


section("A tail becomes the whole",undefined,10,[1,2,3,5],
  "Keep the original normal curve on the page. Circle the set B that is known to have occurred. Now measure the part also satisfying A. For ~P(B)>0~, divide ~P(A\\cap B)~ by ~P(B)~. In this lesson use the stated table entries as given and round only the final answer.",
  ["Above a second limit","A standard normal score Z is already above 1. Given ~P(Z>1)=0.1587~ and ~P(Z>2)=0.0228~ to table accuracy, the fraction also above 2 is ~0.0228/0.1587\\approx0.1437~. The second tail is entirely inside the first."]);
ask("Among scores above average","A standard normal score Z is known to be positive. Use ~\\Phi(1)=0.8413~. Find the conditional probability that Z exceeds 1 to four decimal places.",
  tail,start(10,0,0),"0.3174","Only half of all scores are retained.",
  "The given set is ~Z>0~ and has area 0.5. Its overlap with ~Z>1~ is the whole upper tail beyond 1.",
  "That tail has area ~1-0.8413=0.1587~. Divide by 0.5 to obtain 0.3174.","precision");
ask("A second inspection","A thickness X in mm follows ~N(12,0.16)~. Only items above 12.4 mm are inspected. What fraction of inspected items exceed 12.6 mm? Use ~\\Phi(1)=0.8413~, ~\\Phi(1.5)=0.9332~. Give four decimal places.",
  tail,start(15,2,0),"0.4209","The denominator counts only items sent for inspection.",
  "Use ~Z=(X-12)/0.4~. The cuts become ~(12.4-12)/0.4=1~ and ~(12.6-12)/0.4=1.5~.",
  "Both conditions require ~Z>1.5~. Divide ~1-0.9332~ by ~1-0.8413~ to obtain ~0.0668/0.1587\\approx0.4209~.","precision");
ask("Identify the numerator","A score Z is known to exceed −0.5. We want the conditional probability that it exceeds 1. Which region supplies the numerator?",
  tail,start(10,-1,0),"~Z>1~","Satisfy both inequalities at once.",
  "Every score above 1 already exceeds −0.5. A score such as zero passes only the given test.",
  "The intersection is therefore ~Z>1~. The larger region ~Z>-0.5~ is the denominator.",
  ["~Z>-0.5~","~Z>1~","~-0.5<Z<1~","~Z<1~"]);
ask("A rare delay among delays","A trip time T in minutes follows ~N(38,16)~. Given that T exceeds 40, find the probability it exceeds 46. Use ~\\Phi(0.5)=0.6915~ and ~\\Phi(2)=0.9772~. Give four decimal places.",
  tail,start(20,1,1),"0.0739","Convert both times using a standard deviation of 4 minutes.",
  "Write ~Z=(T-38)/4~. At 40 the score is ~(40-38)/4=0.5~. At 46 it is ~(46-38)/4=2~.",
  "A trip over 46 minutes passes both tests. Divide ~0.0228~ by ~0.3085~ to get about 0.0739.","precision");
ask("A weaker second test","Given that a reading has standard normal score above 1.5, what is the probability that its score exceeds 0.5?",
  tail,start(5,3,0),1,"Compare the two thresholds before looking for numbers.",
  "Everything retained by the first test automatically passes the second. The intersection is the entire given tail.",
  "The numerator and denominator are the same positive probability. Their ratio is 1.");

section("Restrict an interval",undefined,10,[6,7,9],
  "A record may contain only a strip of the normal curve. Mark both edges of the strip. For a new condition, keep its overlap with the strip even if the condition itself extends much farther. In the lab switch between Given set and Overlap.",
  ["Clip the lower side","Suppose ~-0.5<Z<1.5~ and we want ~Z<0.5~. Use left areas 0.3085, 0.6915 and 0.9332 at −0.5, 0.5 and 1.5. The retained area is 0.6247. The overlap is 0.3830. Their ratio is about 0.6131."]);
ask("A symmetric selection","A record includes only standard normal scores between −1 and 1. Given that a score is recorded, find the probability that it is below zero.",
  strip,start(0,1,0),.5,"Reflect the recorded strip about zero.",
  "The two retained regions ~-1<Z<0~ and ~0<Z<1~ have equal area.",
  "One of these two equal regions is required. Its fraction of the whole strip is 0.5.");
ask("A cut inside the band","Lengths L in cm follow ~N(24,4)~. Only lengths between 23 and 27 are stored. Find the probability that a stored length is below 24. Use ~\\Phi(0.5)=0.6915~ and ~\\Phi(1.5)=0.9332~. Give four decimal places.",
  strip,start(0,2,1),"0.3065","The area below 23 is outside the store.",
  "Use ~Z=(L-24)/2~. The cuts 23, 24 and 27 give ~-1/2~, 0 and ~3/2~. The retained area is ~0.9332-0.3085=0.6247~.",
  "The overlap is ~0.5000-0.3085=0.1915~. Hence the required fraction is ~0.1915/0.6247\\approx0.3065~.","precision");
ask("No shared values","Given ~0<Z<2~, find the probability that ~Z<-0.2~.",
  strip,start(-2,3,0),0,"Try to name a single value that satisfies both restrictions.",
  "The given scores are positive. Every score below −0.2 is negative.",
  "No value can meet both conditions. Divide zero by the positive probability of the strip to get 0.");
ask("Repair a denominator","The condition is ~0<Z<2~ and the target is ~Z<1~. Use ~\\Phi(1)=0.8413~ and ~\\Phi(2)=0.9772~. Which calculation gives the conditional probability?",
  strip,start(10,3,0),"~0.3413/0.4772~","Remove the negative half from both cumulative areas.",
  "Under the condition the target becomes ~0<Z<1~. Its area is ~0.8413-0.5=0.3413~.",
  "The denominator is ~0.9772-0.5=0.4772~. The correct ratio is about 0.7152.",
  ["~0.8413/0.9772~","~0.4772/0.3413~","~0.3413/0.4772~","~0.3413/0.9772~"]);
ask("An uneven selection","Only scores between −1 and 2 are kept. What fraction are below 0.5? Use cumulative areas 0.1587, 0.6915 and 0.9772 at −1, 0.5 and 2. Give four decimal places.",
  strip,start(5,5,1),"0.6509","Subtract the same lower area in the numerator and denominator.",
  "The whole strip has area ~0.9772-0.1587=0.8185~. The selected part has area ~0.6915-0.1587=0.5328~.",
  "Divide ~0.5328~ by ~0.8185~. The result is about 0.6509.","precision");

section("Weight the routes",undefined,12,[11,12,14,16],
  "A reading comes from exactly one of two sources. Work out the event probability on each source's own normal scale. Multiply each by the share of readings from that source. Add the two disjoint paths. In the diagram a hit means exceeding a cut, and each shaded area is a joint probability.",
  ["Two lines, one test","Line A makes 70% of the items and its high reading rate is 0.5. On B the rate is 0.1587. The combined rate is ~0.7(0.5)+0.3(0.1587)=0.39761~. It is closer to A's rate because A supplies most of the items."]);
ask("One path through the tree","Route A carries 60% of parcels. On A, the time T in minutes follows ~N(20,16)~. A delay means T exceeds 24. Given ~\\Phi(1)=0.8413~, find the probability that a random parcel goes by A and is delayed.",
  route,start(12,1,1),.09522,"First find a conditional delay rate for A, then include the route share.",
  "On A, ~Z=(T-20)/4~. The cut has ~z=(24-20)/4=1~. Its upper area is ~1-0.8413=0.1587~.",
  "The joint probability is ~0.6(0.1587)=0.09522~ using the stated table value.");
ask("All delays together","Route A is used with probability 0.6 and has delay rate 0.1587. On B, time T follows ~N(24,9)~ and a delay means ~T>24~. Find the total delay probability.",
  route,start(12,1,0),.29522,"A delay on B is a reading above its own mean.",
  "On B, ~Z=(T-24)/3~. The cut gives ~(24-24)/3=0~, so the conditional delay probability is 0.5.",
  "The A and B paths give ~0.6(0.1587)+0.4(0.5)=0.29522~.");
ask("Trace a delayed parcel","The joint probability of A and delay is 0.09522. The probability of any delay is 0.29522. Given a delay, find the chance that the parcel took route A to four decimal places.",
  route,start(12,1,1),"0.3225","Treat all delayed parcels as the new whole.",
  "Only parcels that are delayed remain. Of these we need the part also travelling on A.",
  "Divide the joint probability by the total delay probability, ~0.09522/0.29522\\approx0.3225~.","precision");
ask("One cut on different scales","A makes 30% of rods with length ~N(48,16)~ and B makes the rest with length ~N(47,4)~ in cm. A rod is long if it exceeds 50 cm. Use ~\\Phi(0.5)=0.6915~ and ~\\Phi(1.5)=0.9332~. Find the chance a random rod is long.",
  route,start(6,2,0),.13931,"Standardise 50 separately for each source.",
  "On A use ~Z=(L-48)/4~, giving ~(50-48)/4=0.5~. On B use ~Z=(L-47)/2~, giving ~(50-47)/2=1.5~.",
  "The high rates are 0.3085 and 0.0668. Combine as ~0.3(0.3085)+0.7(0.0668)=0.13931~.");
ask("Bound a combined rate","On two production lines the high reading probabilities are 0.6915 and 0.1587. Both lines contribute a positive share. Which proposed combined rates are possible? Select all that work.",
  route,start(5,3,0),"0.2919|0.5","Change the column width. The resulting rate lies strictly between the given rates.",
  "If the first share is w, the combined rate is ~0.1587+0.5328w~ with ~0<w<1~.",
  "A rate of 0.2919 occurs at ~w=0.25~ and 0.5 occurs at ~w=0.3413/0.5328~. Both are inside the interval.",
  ["0.12","0.1587","0.2919","0.5","0.7"]);
ask("Recover a missing share","Line A has high rate 0.0668 and line B has high rate 0.1587. Their combined high rate is 0.12194. Find the proportion coming from A.",
  route,start(10,4,0),.4,"Use w for A and 1 − w for B.",
  "Write ~0.0668w+0.1587(1-w)=0.12194~. Expand and collect the terms containing w.",
  "Then ~0.0919w=0.1587-0.12194=0.03676~. Dividing gives ~w=0.4~.");

section("Two independent readings",undefined,10,[17,18,20],
  "Think of each independent reading as a hit or a miss. Independence lets you multiply probabilities across readings. For exactly one hit include both possible orders. For at least one, count the double hit too or subtract the chance of no hits from 1.",
  ["One event on each scale","Independent readings exceed their own limits with probabilities 0.5 and 0.1587. The chance of both is ~0.5(0.1587)=0.07935~. Independence allows the product even though the two rates differ."]);
ask("Two high readings","Take two independent standard normal readings. Use ~\\Phi(1)=0.8413~. Find the probability that both exceed 1 to four decimal places.",
  two,start(10,2,0),"0.0252","Each hit is in the same upper tail.",
  "For a single reading the hit probability is ~p=1-0.8413=0.1587~.",
  "Independence gives ~p^2=0.1587^2\\approx0.0252~. Only the double hit is wanted.","precision");
ask("One high, one ordinary","Two independent readings each exceed a limit with probability 0.1587. Find the probability that exactly one exceeds it to four decimal places.",
  two,start(10,2,1),"0.2670","Count both possible orders of a hit and a miss.",
  "The probability of hit then miss is ~0.1587(0.8413)~. The reverse order has the same probability.",
  "The two orders are disjoint, so the required probability is ~2(0.1587)(0.8413)\\approx0.2670~.","precision");
ask("At least one high value","Each of two independent measurements is above its limit with probability 0.1587. Find the probability of at least one high value to four decimal places.",
  two,start(10,2,2),"0.2922","Use the complement of missing twice.",
  "For each reading a miss has probability ~1-0.1587=0.8413~. Independence gives ~0.8413^2~ for two misses.",
  "Subtract from one to obtain ~1-0.8413^2\\approx0.2922~. This includes the case of two hits.","precision");
ask("Different instruments","Two independent instruments have high rates 0.1587 and 0.3085. Find the probability that exactly one reads high to four decimal places.",
  two,start(10,1,1),"0.3693","The two orders no longer have equal probabilities.",
  "First high only has probability ~0.1587(1-0.3085)~. Second high only has probability ~(1-0.1587)0.3085~.",
  "Add these two products to obtain ~0.1587(0.6915)+0.8413(0.3085)\\approx0.3693~.","precision");
ask("A copied reading","A device produces one normal reading and copies it to a second screen. The probability of exceeding a threshold on either individual screen is 0.1587. Find the probability that both screens exceed it.",
  two,start(10,2,0),.1587,"Compare the independent model in the lab with what the device actually does.",
  "Both screens show the very same reading. If the first exceeds the threshold the second must do so as well.",
  "The joint event is just one high reading and has probability 0.1587. Squaring would incorrectly assume independence.");

section("From one area to an exact count",undefined,11,[22,23,25,27],
  "Use the normal curve to find a single hit probability p. For n independent trials with the same p, the count K has model ~B(n,p)~. Use ~P(K=r)=\\binom nr p^r(1-p)^{n-r}~. Its mean np may be fractional. The lab computes the binomial probabilities directly.",
  ["At least one in three","A high reading has probability 0.1587. In three independent trials the chance of none is ~0.8413^3~. The chance of at least one is therefore ~1-0.8413^3\\approx0.4045~."]);
ask("Choose the count model","A reading X follows ~N(28,9)~. A hit means X exceeds 31. Take four independent readings and use ~\\Phi(1)=0.8413~. Which model describes the number of hits?",
  count,start(10,4,1),"~B(4,0.1587)~","Separate the continuous measurement from the discrete count.",
  "Write ~Z=(X-28)/3~. The cut gives ~(31-28)/3=1~ and the hit probability is ~1-0.8413=0.1587~.",
  "There are four independent trials with the same hit rate. Their count has the binomial model ~B(4,0.1587)~ using this table entry.",
  ["~N(28,9)~","~B(4,0.8413)~","~B(4,0.1587)~","~B(31,0.1587)~"]);
ask("One interruption in four","Each of four independent runs has probability 0.1587 of interruption. Find the probability of exactly one interruption to four decimal places.",
  count,start(10,4,1),"0.3780","Choose the interrupted run in four ways.",
  "For one particular position the probability is ~0.1587(0.8413)^3~. There are four disjoint possible positions.",
  "The result is ~4(0.1587)(0.8413)^3\\approx0.3780~.","precision");
ask("Two out of five","The chance of a high normal reading is 0.3085. In five independent readings find the probability of exactly two high values to four decimal places.",
  count,start(5,5,2),"0.3147","Count the pairs of positions for the high values.",
  "The count has distribution ~B(5,0.3085)~. Each arrangement has probability ~0.3085^2(0.6915)^3~.",
  "There are ~\\binom52=10~ choices. Multiply by 10 to get about 0.3147.","precision");
ask("A pair or more","Six independent readings each exceed the control level with probability 0.1587. Find the probability of at least two exceedances to four decimal places.",
  count,start(10,6,4),"0.2441","Leave out the bars labelled zero and one.",
  "With ~K\\sim B(6,0.1587)~, the excluded probabilities are ~0.8413^6~ and ~6(0.1587)(0.8413)^5~.",
  "Subtract both terms from 1. The required probability is approximately 0.2441.","precision");
ask("A long-run average","An inspection uses eight independent readings, each with a 0.0668 chance of being flagged. What is the expected number flagged per inspection?",
  count,start(15,8,3),.5344,"A mean count need not be a possible outcome.",
  "For ~K\\sim B(8,0.0668)~, use ~E(K)=np~.",
  "The expected count is ~8(0.0668)=0.5344~. This is an average over inspections, not a particular observed count.");
ask("Audit a binomial claim","Select all designs that justify a binomial model for the number of high readings.",
  count,start(10,5,3),"Five independent readings at one fixed rate|Eight independent fair tests with a hit chance of 0.5 each","Look for a fixed number, a common probability and independence.",
  "The designs with five independent readings and eight independent tests each have a fixed number of trials and one common hit probability.",
  "Stopping at the first hit gives a variable number of trials. Copying creates dependence, and changing the rate violates the common probability assumption.",
  ["Stop at the first hit","Five independent readings at one fixed rate","Copy one result four times","Eight independent fair tests with a hit chance of 0.5 each","Use different hit rates for successive trials"]);

section("Exit check",undefined,7,[28,29,30],
  "Identify the experiment before calculating. A condition restricts the whole population. A route supplies one of several alternatives. Independent readings create repeated opportunities. Explain why the chosen operations fit the situation.",
  ["One measurement, two limits","Given that ~Z>0~, the probability that ~Z>2~ is about ~0.0228/0.5=0.0456~ using a right tail of 0.0228. Both inequalities refer to the same observation, so multiplying two separate chances would be inappropriate."]);
ask("Exit · within the upper half","A mass M in grams has distribution ~N(80,16)~. Among items heavier than 80 g, what fraction exceed 86 g? Use ~\\Phi(1.5)=0.9332~.",
  tail,start(15,0,0),.1336,"The standard deviation is 4 g and the reference group is the upper half.",
  "Use ~Z=(M-80)/4~. The limits give ~(80-80)/4=0~ and ~(86-80)/4=1.5~.",
  "The overlap has area ~1-0.9332=0.0668~. Divide by the retained area 0.5 to get 0.1336.");
ask("Exit · unequal flows","A supplies 20% of items. Its chance of exceeding a limit is 0.5. On B the limit is one standard deviation below the mean. Use ~\\Phi(1)=0.8413~. Find the probability of exceeding the limit across both sources.",
  route,start(4,5,0),.77304,"On B the upper region includes the centre.",
  "On B the cut has ~z=(x-\\mu)/\\sigma=-1~. By symmetry ~P(Z>-1)=\\Phi(1)\\approx0.8413~.",
  "Weight by the shares and add, giving ~0.2(0.5)+0.8(0.8413)=0.77304~.");
ask("Exit · two alerts","A reading R follows ~N(50,25)~. An alert means ~R>55~. In four independent readings, find the probability of exactly two alerts to four decimal places. Use ~\\Phi(1)=0.8413~.",
  count,start(10,4,2),"0.1070","Find the alert probability for one reading, then count the possible pairs.",
  "Use ~Z=(R-50)/5~. The score is ~(55-50)/5=1~, giving alert probability ~1-0.8413=0.1587~.",
  "With ~K\\sim B(4,0.1587)~, use ~P(K=2)=6(0.1587)^2(0.8413)^2~. This gives approximately 0.1070.","precision");

export const s1NormalModelsDeck=assemble(advancedLessons.find(l=>l.id==="s1NormalModels")!,groups,cards,{model:tail,seed:start(10,0,0)},{
  hook:"The same normal tail can be divided by another area, multiplied by a route share or used as a hit rate. What does the experiment tell us to do?",
  objective:"Use normal areas in conditional probabilities, weighted paths and counts of independent events.",
  success:"I can identify the given set, distinguish routes from independent trials and justify an exact binomial calculation.",
  codes:"9709 S1 · 5.5 The normal distribution · Probability models",
  homework:"Use ~\\Phi(0.5)=0.6915~ and ~\\Phi(1)=0.8413~. Given ~Z>-0.5~, find the probability that Z exceeds 1. A source producing 70% of items has a high rate of 0.3085, the other a rate of 0.0668. Find the combined rate. For three independent readings at rate 0.3085, find the probability of exactly one high value. Give four decimal places.",
  examples,notes:[
    ["Condition","Keep the given set as the denominator. Use only the overlap in the numerator."],
    ["Different sources","Standardise the cut separately on each scale. Weight each conditional area by the chance of its source."],
    ["Independent readings","Multiply across readings only with a reason for independence. Add disjoint orders."],
    ["Counts","For n independent trials at a common rate p use ~B(n,p)~. Its expected count is np."],
    ["Accuracy","Use the supplied table entries throughout. Keep intermediate products before rounding the final probability."]
  ]
});
