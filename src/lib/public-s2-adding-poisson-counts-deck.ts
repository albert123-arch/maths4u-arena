import {advancedLessons} from "./public-advanced-lessons";
import type {S2PoissonTotalsModel} from "./public-s2-adding-poisson-counts-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2PoissonTotalsModel>();
const a="s2PoissonTotalsPool",b="s2PoissonTotalsTime",c="s2PoissonTotalsSplit",d="s2PoissonTotalsPair",e="s2PoissonTotalsCommon";
const start=(...v:number[])=>[...v,0];

section("Add independent counts",undefined,10,[1,2,4],
  "If X and Y are independent Poisson counts with means ~\\lambda_X~ and ~\\lambda_Y~, then ~T=X+Y\\sim\\mathrm{Po}(\\lambda_X+\\lambda_Y)~. This identifies the entire distribution. Check first that a combined event is counted once and that the counts are independent. Add the expected numbers of events for the periods being studied.",
  ["Two help desks","In one hour the two desks independently receive Poisson numbers of calls with means 1.5 and 2.5. The total has mean and variance 4. Exactly three calls altogether can occur in four different splits. The sum rule combines them at once, giving ~P(T=3)=e^{-4}4^3/3!=0.195366\\ldots~."]);
ask("Pool two counters","Independent Poisson counts have means 2.25 and 1.75. Give the mean and variance of their sum, in order.",
  a,start(0,0,0),[4,4],"Identify the distribution of the sum.",
  "The means add to ~2.25+1.75=4~.",
  "The total is Poisson, so its variance is also 4.","ordered");
ask("Three requests","The numbers of requests at two terminals are independent Poisson variables with means 2 and 1. Find the chance of exactly three requests altogether to 4 decimal places.",
  a,start(7,0,0),"0.2240","A total of three includes every split across the terminals.",
  "Add the parameters to obtain ~T\\sim\\mathrm{Po}(3)~.",
  "Use ~P(T=3)=e^{-3}3^3/6=0.224041\\ldots~.","precision");
ask("At most two defects","Two independent Poisson counts of surface defects have means 2.5 and 2. Find the probability of at most two defects in all to 4 decimal places.",
  a,start(9,1,1),"0.1736","Include the zero total.",
  "With total mean 4.5 the required counts are 0, 1 and 2.",
  "Their probability is ~e^{-4.5}(1+4.5+4.5^2/2)=0.173578\\ldots~.","precision");
ask("A queue forms","Three independent Poisson arrival counts have means 1, 1.5 and 2.5. A queue forms if the total exceeds two. Find its probability to 4 decimal places.",
  a,start(11,1,1),"0.8753","Subtract the chance that the two available places suffice.",
  "The total mean is 5. The probability of no queue is ~e^{-5}(1+5+25/2)~.",
  "Subtracting from 1 gives ~0.875347\\ldots~.","precision");
ask("Recover a mean","The sum of two independent Poisson variables has SD 3. One component has mean 3.25. Find the other mean.",
  a,start(14,1,0),"23/4","Recover the total variance first.",
  "The variance and mean of the sum are both ~3^2=9~.",
  "The missing component mean is ~9-3.25=5.75~.");

section("Align the observation periods",undefined,10,[6,7,9,10],
  "A rate gives an expected count only after multiplication by exposure. For independent Poisson processes with rates ~r_A,r_B~ and observation times ~t_A,t_B~, the total mean is ~r_A t_A+r_B t_B~. The times may differ. Convert each duration to the units of its own rate.",
  ["Two watch periods","Watch A for half an hour at 4 per hour and B for 20 minutes at 3 per hour. Their independent Poisson counts have means 2 and 1. The total is Poisson with mean 3. The probability of no events is ~e^{-3}~. Equivalently, independence gives ~e^{-2}e^{-1}~."]);
ask("Short observations","Two independent Poisson streams run at 6 and 4 per hour. Watch the first for 15 minutes and the second for 30 minutes. Find the expected total.",
  b,start(0,0,0),"7/2","Convert minutes to fractions of an hour.",
  "The expected counts are ~6/4=1.5~ and ~4/2=2~.",
  "Add to obtain 3.5 events on average.");
ask("A silent interval","Watch two independent Poisson processes for half an hour each. Their rates are 4 and 6 per hour. Find the probability that neither records an event to 4 decimal places.",
  b,start(8,1,1),"0.0067","A zero total means both counts vanish.",
  "The expected total is ~4(0.5)+6(0.5)=5~.",
  "The zero probability is ~e^{-5}=0.006737\\ldots~.","precision");
ask("At least one call","Independent Poisson lines receive 2 and 6 calls per hour. Monitor the first for 30 minutes and the second for 15 minutes. Find the probability of at least one call in total to 4 decimal places.",
  b,start(4,0,1),"0.9179","Work from the empty event.",
  "The total mean is ~2(1/2)+6(1/4)=2.5~.",
  "The required probability is ~1-e^{-2.5}=0.917915\\ldots~.","precision");
ask("Choose the second duration","Stream A contributes Poisson mean 1. An independent stream B has rate 3 per hour. For the combined Poisson zero probability to be ~e^{-3.25}~, how many minutes should B be observed?",
  b,start(12,0,0),45,"Compare the exponent with the sum of the means.",
  "With t in hours solve ~1+3t=3.25~.",
  "Hence ~t=0.75~ hours, or 45 minutes.");
ask("Different surfaces","Independent Poisson flaw counts have mean densities 0.5 per square metre on one fabric and 0.25 on another. Inspect 3 and 8 square metres respectively. Find the total count variance.",
  b,start(16,1,0),"7/2","Use area as the exposure.",
  "The two means are ~0.5(3)=1.5~ and ~0.25(8)=2~.",
  "The combined Poisson variance is the sum of these means, 3.5.");

section("Explain a known total",undefined,11,[11,12,14,15],
  "For independent Poisson counts let ~T=X+Y~. Given that ~T=k~, a proposed value ~X=r~ forces ~Y=k-r~. Multiply the separate probabilities for this split and divide by ~P(T=k)~. Sum only over possible non-negative integers. The exponential factors cancel in this conditional calculation.",
  ["One from the first source","Take independent ~X\\sim\\mathrm{Po}(1)~ and ~Y\\sim\\mathrm{Po}(2)~. Given a total of three, exactly one from X requires exactly two from Y. The joint probability is ~2e^{-3}~. Divide by ~P(T=3)=27e^{-3}/6~ to obtain ~4/9~. The resulting probabilities across the four splits must add to one."]);
ask("Feasible splits","Two independent Poisson counts with positive means add to 4. How many possible ordered pairs of counts are there?",
  c,start(0,0,0),5,"List every possible value of the first count, including zero.",
  "The first count ranges from 0 to 4 inclusive.",
  "Each determines the second uniquely, giving five pairs.");
ask("Even split","Independent Poisson variables X and Y each have mean 2.25. Given a total of four, find the probability that each contributes two.",
  c,start(8,0,1),"3/8","Divide the product of the two masses at 2 by the total mass at 4.",
  "With ~m=2.25~, the ratio is ~[e^{-2m}m^4/(2!)^2]/[e^{-2m}(2m)^4/4!]~.",
  "Cancelling gives ~24/(4\\cdot16)=3/8~.");
ask("No contribution from X","Independent Poisson counts X and Y have means 1.5 and 3. Given ~X+Y=4~, find the probability that X is zero.",
  c,start(5,0,0),"16/81","The required pair is zero and four.",
  "Divide ~e^{-4.5}3^4/4!~ by ~e^{-4.5}4.5^4/4!~.",
  "This gives ~(3/4.5)^4=(2/3)^4=16/81~.");
ask("Either source","Independent Poisson counts have means 3 and 1. Given that the total is one, find the probability that the first source supplied it.",
  c,start(11,1,1),"3/4","Compare the single split with the total.",
  "The probability of one from the first and zero from the second is ~3e^{-4}~.",
  "The probability of a total of one is ~4e^{-4}~, giving a ratio of ~3/4~.");
ask("A nonempty contribution","X and Y are independent Poisson counts with the same positive mean. Given a total of six, find the probability both sources contributed at least once.",
  c,start(8,1,0),"31/32","Exclude the two extreme splits.",
  "With common mean m, all six from one specified source has conditional probability ~m^6/(2m)^6=1/64~.",
  "The extreme splits are disjoint. The result is ~1-2/64=31/32~.");

section("Repetition changes the model",undefined,10,[16,17,19],
  "For independent copies ~X_1,X_2\\sim\\mathrm{Po}(\\lambda)~, their sum is Poisson with mean ~2\\lambda~. In contrast, ~2X~ is twice a single count. It has variance ~4\\lambda~ and only even values. The difference of two independent positive-mean Poisson counts can be negative, so it cannot itself be Poisson.",
  ["Two scans of one record","A file contains ~X\\sim\\mathrm{Po}(1.5)~ entries. Counting the same file twice produces mean 3 and variance 6. A total of one is impossible. Reading two independent files of this type instead gives ~\\mathrm{Po}(3)~ and one entry has probability ~3e^{-3}~. Switch between the two designs in the model."]);
ask("Double a count","Given ~X\\sim\\mathrm{Po}(2)~, find ~P(2X=3)~.",
  d,start(0,0,0),0,"Think about the support of X.",
  "The equation would need ~X=1.5~.",
  "A Poisson variable has only non-negative integer values, so the probability is 0.");
ask("A second independent file","Independent copies of a Poisson count each have mean 1.5. Find the probability that their sum is one to 4 decimal places.",
  d,start(11,1,0),"0.1494","Add the two parameters.",
  "The total has Poisson mean 3.",
  "Its mass at one is ~3e^{-3}=0.149361\\ldots~.","precision");
ask("A weighted total","Independent ~X\\sim\\mathrm{Po}(2)~ and ~Y\\sim\\mathrm{Po}(1)~ give ~T=2X+Y~. Find the mean and variance of T.",
  d,start(15,0,1),[5,9],"Combine the contributions to the two moments separately.",
  "The mean is ~2(2)+1=5~.",
  "The variance is ~2^2(2)+1=9~. The unequal values rule out a Poisson total.","ordered");
ask("Count the valid pairs","Independent X and Y each have Poisson mean 1. Find ~P(2X+Y=2)~ to 4 decimal places.",
  d,start(7,0,1),"0.2030","Identify all non-negative integer solutions.",
  "The pairs are ~(0,2)~ and ~(1,0)~. Their joint probabilities are ~e^{-2}/2~ and ~e^{-2}~.",
  "Adding gives ~1.5e^{-2}=0.203002\\ldots~.","precision");
ask("Reject a proposed distribution","X and Y are independent Poisson variables with positive means. What immediately rules out a Poisson model for ~X-Y~?",
  d,start(8,1,1),"It can take negative values","Try a small pair of possible counts.",
  "Independence gives positive probability to ~X=0~ and ~Y=1~ together.",
  "Their difference is −1, which is outside the Poisson support.",["It has a finite variance","It can take negative values","It can equal zero"]);

section("Remove overlap",undefined,12,[21,22,24,26],
  "Suppose ~A=L+C~ and ~B=C+R~ count events in two regions. The independent Poisson variables L, C and R count left only, common and right only. A union counts C once. The recorded sum ~A+B~ counts C twice. Write the required quantity in terms of independent pieces before choosing a distribution.",
  ["Two adjacent sensors","The three independent pieces L, C and R have means 1, 2 and 3. The union count ~L+C+R~ is Poisson with mean 6. The sum of the two readings is ~L+2C+R~. Its mean is 8 and its variance is ~1+4(2)+3=12~. Both sensors are silent exactly when the union is empty, with probability ~e^{-6}~."]);
ask("Disjoint baseline","Two disjoint regions in a homogeneous Poisson process each have mean 2. Find the probability of a combined count of two to 4 decimal places.",
  e,start(0,0,0),"0.1465","The regions supply independent counts.",
  "Their sum is Poisson with mean 4.",
  "The mass at two is ~e^{-4}4^2/2=0.146525\\ldots~.","precision");
ask("Shared mean","In a Poisson process two windows each have mean 2 and their overlap has mean 1. Find the mean count of distinct events in their union.",
  e,start(8,0,1),3,"Subtract the common mean once.",
  "The separate means add to 4.",
  "One copy of the common mean is extra, so the union mean is ~4-1=3~.");
ask("Variance of the recorded sum","Two windows of a Poisson process each have mean 2 and their common part has mean 1. Find the variance when their counts are added without removing duplicates.",
  e,start(8,0,0),6,"Write the count as left only, twice the shared part and right only.",
  "Each exclusive part has mean 1. The three parts are independent.",
  "Their variance contributions are ~1+4(1)+1=6~.");
ask("Two silent sensors","Two regions of a Poisson process have expected counts 4 and 4. Their intersection has mean 1. Find the probability that both are empty to 4 decimal places.",
  e,start(4,1,1),"0.0009","Identify the region which must contain no events.",
  "The union has mean ~4+4-1=7~.",
  "The empty probability is ~e^{-7}=0.000911\\ldots~.","precision");
ask("Full overlap","Two displays show the identical Poisson count of mean 4. Find the variance of the sum of their displays.",
  e,start(16,1,0),16,"Treat the displays as one measurement read twice.",
  "The displayed sum is ~2X~ with ~\\operatorname{Var}(X)=4~.",
  "Its variance is ~2^2(4)=16~.");
ask("Recover the overlap","Two windows of a Poisson process have means 2 and 2. The sum counting shared events twice has variance 7. Find the expected number of common events.",
  e,start(12,0,0),"3/2","Let c denote the common mean.",
  "The variance is ~(2-c)+4c+(2-c)=4+2c~.",
  "Solving ~4+2c=7~ gives ~c=1.5~, which is feasible.");
ask("New information after silence","Two windows of a Poisson process each have mean 4 with overlap mean 2.5. Given that the first is empty, find the probability that the second is also empty to 4 decimal places.",
  e,start(10,1,1),"0.2231","The common part is already known to be empty.",
  "The independent part unique to the second has mean ~4-2.5=1.5~.",
  "Its zero probability is ~e^{-1.5}=0.223130\\ldots~.","precision");

section("Exit check",undefined,7,[28,29,30],
  "Add the parameters only for an ordinary sum of independent Poisson counts. Use exact splits for a known total. When inputs share events, rebuild the count from disjoint parts.",
  ["A shared event log","One log counts all events in minutes 0 to 5, another in minutes 4 to 8. A homogeneous Poisson process has rate 0.5 per minute. The union covers eight minutes with Poisson mean 4. The added logs count one minute twice, giving mean 4.5 and variance ~0.5(4+4+3)=5.5~."]);
ask("Exit · align the rates","Two independent streams have Poisson rates 5 and 6 per hour. The first is observed for 12 minutes and the second for 15. Give the combined Poisson mean.",
  b,start(6,0,1),"5/2","Express each duration as a fraction of an hour.",
  "The contributions are ~5(12/60)=1~ and ~6(15/60)=1.5~.",
  "The combined mean is 2.5.");
ask("Exit · split a pair","X and Y are independent Poisson counts with means 1 and 2. Given ~X+Y=2~, find the chance that one came from each.",
  c,start(5,0,1),"4/9","Use the split one and one.",
  "Its joint probability is ~2e^{-3}~. The total of two has probability ~9e^{-3}/2~.",
  "Their ratio is ~4/9~.");
ask("Exit · extra weight","Independent Poisson counts have means 1 and 3 for X and Y respectively. Find the variance of ~2X+Y~.",
  d,start(7,0,1),7,"A doubled X contributes four times its variance.",
  "The separate variance contributions are ~4(1)~ and 3.",
  "Independence gives total variance 7.");

export const s2PoissonTotalsDeck=assemble(advancedLessons.find(l=>l.id==="s2PoissonTotals")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Do two counters record two independent streams or two views of the same events?",
  objective:"Add independent Poisson counts, recover conditional splits and recognise when the sum rule fails.",
  success:"I can align the observation windows and distinguish a union from a total that counts events twice.",
  codes:"9709 Probability & Statistics 2 · 6.2 · Linear combinations of random variables",
  homework:"Three independent Poisson counts L, C and R have means 2, 1 and 3. Sensors report ~A=L+C~ and ~B=C+R~. Find the distribution of the number of distinct events. Find the mean and variance of the recorded sum. Given that there were exactly two distinct events, find the chance that both occurred in C.",
  examples,notes:[
    ["Pool","Independent Poisson counts add to a Poisson count with the sum of the means."],
    ["Exposure","Multiply each rate by its own time or area before adding."],
    ["Split","For a fixed total, divide the joint probability of a split by the probability of the total."],
    ["Repeats","Doubling a single count multiplies its variance by four."],
    ["Overlap","Count the shared part once in a union and twice in the sum of two readings."]
  ]
});
