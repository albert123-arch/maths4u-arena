import {advancedLessons} from "./public-advanced-lessons";
import type {S2PoissonProcessModel} from "./public-s2-modelling-poisson-events-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2PoissonProcessModel>();
const a="s2PoissonProcessStream",b="s2PoissonProcessTime",c="s2PoissonProcessArea",d="s2PoissonProcessOverlap",e="s2PoissonProcessRepeat";
const start=(...v:number[])=>[...v,0];

section("Ask how the events arise",undefined,10,[1,2,4],
  "A homogeneous Poisson model is plausible when the rate is stable, counts in disjoint regions are independent and events occur singly. In a very short interval the chance of multiple arrivals should be negligible compared with the chance of one. Look for queues, common triggers, clustering or changing rates before choosing the model.",
  ["A count with the right mean but the wrong pattern","Suppose a machine releases parts in pairs. The number Y of releases in one minute has distribution ~\\mathrm{Po}(1)~. The part count ~X=2Y~ has mean 2, yet ~P(X=1)=0~ and ~P(X=0)=e^{-1}~. A ~\\mathrm{Po}(2)~ part count would allow one part and would have empty probability ~e^{-2}~. Use the experiment to compare repeated samples."]);
ask("A plausible setting","Which observation most strongly supports a homogeneous Poisson model for individual arrivals?",
  a,start(0,0,0),"Single independent arrivals occur at a steady rate","Consider spacing, dependence and variation in the rate.",
  "A bell creates batches and a timer creates regular spacing.",
  "Single independent arrivals at a steady rate meet the stated conditions.",["Groups enter together after a bell","Single independent arrivals occur at a steady rate","A timer admits one person every 30 seconds"]);
ask("Test a paired process","A dispenser always releases exactly two items at once. Find the probability that a complete minute contains an odd number of items.",
  a,start(3,1,0),0,"Express the total in terms of the release count.",
  "With Y releases the observed count is ~2Y~.",
  "Every such count is even, so the probability is 0.");
ask("Mean item count","Each release supplies two parts. If the mean number of releases is 1 per minute, what is the mean number of parts per minute?",
  a,start(7,1,0),2,"Count parts per release.",
  "Multiplying every release count by two also doubles its expectation.",
  "Thus the mean is ~2\\times1=2~ parts per minute.");
ask("Empty paired window","In a minute the release count is ~\\mathrm{Po}(1)~ and all releases contain two parts. Find the chance of zero parts to 4 decimal places.",
  a,start(12,1,1),"0.3679","Zero parts is equivalent to no releases.",
  "Use the distribution of releases. Its zero probability is ~e^{-1}~.",
  "This gives 0.3679. Treating the individual parts as independent would give a different result.","precision");
ask("Interpret a short run","A sample of twelve windows has no odd counts. Which conclusion is justified?",
  a,start(16,0,1),"Check for pairing and collect more evidence","Is an all-even sample impossible under single arrivals?",
  "A Poisson model allows every non-negative integer, including the observed even values.",
  "The pattern motivates investigation but a finite sample cannot establish pairing by itself.",["Paired releases have been proved","An ordinary Poisson model is impossible","Check for pairing and collect more evidence"]);

section("Choose the exposure in time",undefined,10,[6,7,9,10],
  "Define the event and the duration before calculating. With a constant rate r and a duration t in matching units, use ~X\\sim\\mathrm{Po}(rt)~. Disjoint observation times can be combined when the model justifies independence. Periods with a changed rate must be considered separately.",
  ["A station changes shift","A station receives calls at 0.25 per minute for 4 minutes and then 0.5 per minute for 4 minutes. The periods are independent. The two means are 1 and 2. The probability of silence throughout is ~e^{-1}e^{-2}=e^{-3}\\approx0.0498~. Applying the first rate throughout would underestimate the expected count."]);
ask("Choose a unit","A sensor averages 15 signals per hour. Give the mean rate per minute.",
  b,start(0,0,0),"1/4","Divide by the number of minutes in an hour.",
  "There are 60 minutes per hour.",
  "Thus the rate is ~\\frac{15}{60}=\\frac14~ per minute.");
ask("Leave the clock running","A receiver records 0.25 signals per minute on average under a Poisson model. Find the probability of silence over 12 minutes to 4 decimal places.",
  b,start(12,0,0),"0.0498","Convert the exposure to an expected count.",
  "The mean is ~12\\times0.25=3~.",
  "The zero term is ~e^{-3}\\approx0.0498~.","precision");
ask("Exactly two customers","Customers arrive independently at a steady mean rate of 0.5 per minute. In a 6-minute Poisson window find the chance of exactly two customers to 4 decimal places.",
  b,start(6,1,1),"0.2240","The count mean is different from the rate.",
  "The mean is 3, so use ~e^{-3}\\frac{3^2}{2!}~.",
  "This is ~0.224041\\ldots~, giving 0.2240.","precision");
ask("Changing rate","Four minutes at 0.5 events per minute are followed by 8 minutes at 0.25 per minute. Find the total expected count.",
  b,start(4,1,0),4,"Calculate a mean for each period.",
  "The separate means are ~4(0.5)=2~ and ~8(0.25)=2~.",
  "Add the expected counts to obtain 4.");
ask("A pause in recording","A Poisson sensor at rate 0.25 per minute records for 3 minutes, pauses for 2 minutes and records for 5 more minutes. Give c if the probability of no recorded events is ~e^{-c}~.",
  b,start(8,0,0),2,"Events during the pause are not recorded.",
  "The two active intervals are disjoint with total length 8 minutes.",
  "Their empty probabilities multiply to ~e^{-0.25(3+5)}=e^{-2}~, giving ~c=2~.");

section("Scale by length or area",undefined,11,[11,12,14,15],
  "For events scattered independently with uniform intensity r per unit area, multiply r by the observed area. For defects along a line, multiply the linear rate by length. When all lengths are scaled by a factor c, area scales by ~c^2~. A model may fail if damage spreads from one defect to another.",
  ["A rectangular inspection patch","At a mean of 0.5 defects per square metre, a rectangle 1.5 m by 2 m has mean count ~0.5(1.5)(2)=1.5~. The chance of finding at least one defect is ~1-e^{-1.5}\\approx0.7769~. Doubling both lengths makes the new mean 6."]);
ask("Choose the exposure","Paint specks are modelled with constant intensity per square metre. Which measurement belongs in the mean formula?",
  c,start(0,0,0),"Area of the painted region","Check the units of the intensity.",
  "Multiplying specks per square metre by square metres gives a count.",
  "The required exposure is the area of the painted region.",["Area of the painted region","Length of its perimeter","Length of its longest side"]);
ask("Mean on a strip","Defects occur with mean density 0.5 per square metre. Give the mean count on a strip 1.5 m wide and 2 m high.",
  c,start(6,0,0),"3/2","Compute the area first.",
  "The area is ~1.5(2)=3~ square metres.",
  "The expected count is ~3(0.5)=1.5~.");
ask("Inspect a taller strip","Independent flaws occur at one per square metre on average. Find the chance of any flaw on a 1.5 m by 3 m rectangle under a Poisson model, to 4 decimal places.",
  c,start(6,1,1),"0.9889","Use the complement of an empty patch.",
  "The mean count is ~1.5\\times3=4.5~.",
  "Thus ~P(X>0)=1-e^{-4.5}\\approx0.9889~.","precision");
ask("Enlarge both dimensions","An inspection region has mean count 3. The intensity is unchanged when both dimensions are doubled. Find the new mean count.",
  c,start(8,0,1),12,"Track how the area changes.",
  "Doubling both dimensions multiplies area by 4.",
  "The new mean is ~4(3)=12~.");
ask("Length rather than area","Cracks along a cable have constant mean rate 0.8 per metre. A 250 cm length is checked. What is the mean count?",
  c,start(12,1,0),2,"Change centimetres into metres.",
  "The length is ~250/100=2.5~ m.",
  "The mean is ~0.8(2.5)=2~.");

section("Remove overlap before using independence",undefined,10,[16,17,19],
  "Two observation windows can share some of the same events. For both windows to be empty, the entire union must be empty. Write ~L=L_A+L_B-L_{\\text{shared}}~ and calculate ~e^{-rL}~. Given that A is empty, the only extra condition for B to be empty concerns the portion of B outside A.",
  ["Two observers of one stream","At rate 0.25 per minute, A observes minutes 0 to 4 and B observes minutes 2 to 6. Their overlap is 2 minutes. The union lasts 6 minutes, so the probability both are empty is ~e^{-1.5}~. Given that A is empty, the chance B is empty is ~e^{-0.5}~ since only two further minutes must be clear."]);
ask("Coincident windows","Two observers start together and watch the same arrivals for 4 minutes each. How many minutes of distinct time are observed?",
  d,start(0,0,0),4,"Both observers see the same interval.",
  "The overlap is the full 4 minutes.",
  "Thus the union length is ~4+4-4=4~ minutes.");
ask("Read an overlap","A observes minutes 0 to 4 and B observes minutes 2 to 6. Give the shared time and the union time, in minutes.",
  d,start(4,0,0),[2,6],"Identify the common endpoints.",
  "Minutes 2 to 4 belong to both windows, giving 2 minutes.",
  "Their union extends from 0 to 6, giving 6 minutes.","ordered");
ask("Joint silence","Two 6-minute windows on the same Poisson stream start 3 minutes apart. At rate 0.5 per minute, write the probability of no events in either window as ~e^{-c}~. Give c.",
  d,start(6,1,1),"9/2","The second observer adds only 3 minutes.",
  "The distinct time observed is ~6+3=9~ minutes.",
  "The union mean is ~0.5(9)=4.5~, so ~c=\\frac92~.");
ask("Given that A was empty","A observes minutes 0 to 4 and B observes minutes 2 to 6 of a Poisson stream with rate 0.25 per minute. Given no arrivals in A, find the chance of at least one in B to 4 decimal places.",
  d,start(4,0,0),"0.3935","Only the part of B after time 4 remains uncertain.",
  "That disjoint 2-minute interval has mean 0.5.",
  "The required chance is ~1-e^{-0.5}\\approx0.3935~.","precision");
ask("Two separated watches","Two 4-minute observation windows start 8 minutes apart. A Poisson stream has rate 0.25 per minute. If the chance that both windows are empty is ~e^{-c}~, find c.",
  d,start(16,0,0),2,"Omit the unobserved gap.",
  "The two 4-minute windows are disjoint, covering 8 minutes in total.",
  "This gives ~c=8(0.25)=2~.");

section("Count the empty windows",undefined,12,[21,22,24,26],
  "A Poisson count in one interval can also define a yes-or-no event. Let ~q=e^{-\\lambda}~ be the probability of an empty interval. For n independent windows with the same mean, the number E of empty windows follows ~\\mathrm B(n,q)~. For exactly one empty window the probability is ~nq(1-q)^{n-1}~. Verify independence and equal probabilities before using this step.",
  ["Three quiet-or-busy trials","For three disjoint windows each with mean 1, the empty probability is ~e^{-1}~. The chance of exactly one empty window is ~3e^{-1}(1-e^{-1})^2\\approx0.4410~. In contrast, the chance all three are empty is ~e^{-3}\\approx0.0498~."]);
ask("Empty-window parameter","One window has Poisson mean 0.5. Find its probability of being empty to 4 decimal places.",
  e,start(0,0,0),"0.6065","Evaluate the zero term.",
  "The probability is ~e^{-0.5}~.",
  "It is ~0.606530\\ldots~, giving 0.6065.","precision");
ask("All four quiet","Four independent windows each have Poisson mean 0.5. If the probability all are empty is ~e^{-c}~, find c.",
  e,start(3,0,0),2,"Multiply the four equal empty probabilities.",
  "The product is ~(e^{-0.5})^4~.",
  "It equals ~e^{-2}~, giving ~c=2~.");
ask("Exactly one of two","Each of two disjoint windows has Poisson mean 1 in a homogeneous process. Find the probability exactly one is empty, to 4 decimal places.",
  e,start(1,1,1),"0.4651","Either window can be the empty one.",
  "The probability is ~2e^{-1}(1-e^{-1})~.",
  "It equals ~0.465088\\ldots~, so enter 0.4651.","precision");
ask("Select the empty window","For four independent Poisson counts of mean 0.5, find the probability that exactly one count is zero, to 4 decimal places.",
  e,start(3,0,1),"0.1478","Choose the position of the zero and require the other counts to be positive.",
  "There are four positions. Each contributes ~e^{-0.5}(1-e^{-0.5})^3~.",
  "Multiplication by 4 gives ~0.147790\\ldots~, hence 0.1478.","precision");
ask("Count the successes","Eight independent windows have equal Poisson mean 1. Find the coefficient c if the expected number of empty windows is ~ce^{-1}~.",
  e,start(7,1,0),8,"Empty is a success with probability ~e^{-1}~.",
  "The number of empty windows follows ~\\mathrm B(8,e^{-1})~.",
  "Its expectation is ~8e^{-1}~, so ~c=8~.");
ask("When a binomial model fails","Which change most directly invalidates the independence assumption for counting empty windows of a Poisson stream?",
  e,start(4,0,1),"Use windows with shared observation time","Ask whether one arrival can affect two emptiness indicators.",
  "In overlapping windows a shared arrival forces both to be non-empty.",
  "With positive rate and positive overlap, the two indicators are dependent.",["Rename the windows","Use windows with shared observation time","Record the same disjoint windows in reverse order"]);
ask("No empty windows","For three independent windows each with Poisson mean 1, write the probability none is empty as ~(1-e^{-1})^c~. Give c.",
  e,start(2,1,0),3,"Each window has to contain at least one event.",
  "For one window the chance of being non-empty is ~1-e^{-1}~.",
  "The product over three windows is the third power, giving ~c=3~.");

section("Exit check",undefined,7,[28,29,30],
  "Identify a count, an exposure and the relevant assumptions. Use a single mean for the observed region. For multiple windows, separate shared and disjoint parts. Specify whether a second count concerns individual events or the windows themselves.",
  ["Two disjoint inspection zones","Consider a surface with a uniform Poisson rate of two flaws per square metre. Adjacent non-overlapping zones have areas 0.5 and 1 square metre. The probability the larger zone is clear and the smaller is not is ~e^{-2}(1-e^{-1})\\approx0.0855~. The product uses independent counts on disjoint areas."]);
ask("Exit · area and units","A rectangular sheet is 2.5 m by 2 m. A Poisson model has mean density 0.5 flaws per square metre. Give the expected number on the sheet.",
  c,start(10,0,0),"5/2","Multiply the density by the observed area.",
  "The area is 5 square metres.",
  "The expected count is ~0.5(5)=2.5~.");
ask("Exit · overlap correction","Two 6-minute windows start 2 minutes apart on a stream at mean rate 0.5 per minute. Find the mean number of distinct arrivals observed.",
  d,start(4,1,1),4,"Count the common minutes once.",
  "Their union has length ~6+2=8~ minutes.",
  "The expected count is ~8(0.5)=4~.");
ask("Exit · an empty run","Three independent intervals each have Poisson mean 1. Find the probability that all are empty to 4 decimal places.",
  e,start(2,1,0),"0.0498","Multiply the three zero probabilities.",
  "Independence gives ~(e^{-1})^3=e^{-3}~.",
  "This rounds to 0.0498.","precision");

export const s2PoissonProcessDeck=assemble(advancedLessons.find(l=>l.id==="s2PoissonProcess")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can two streams with the same average count have different chances of an empty minute?",
  objective:"Choose and evaluate a Poisson model for time, length and area, accounting for overlap and repeated windows.",
  success:"I can justify the observation region and explain when multiplying probabilities is valid.",
  codes:"9709 Probability & Statistics 2 · 6.1 · The Poisson distribution",
  homework:"Single arrivals follow a homogeneous Poisson process with mean rate 0.5 per minute. A watches minutes 0 to 4 and B watches minutes 3 to 7. Find the probability both see no arrivals. Given A sees none, find the probability B sees at least one. For four independent repeats of the entire experiment find the probability exactly one repeat has no arrivals in either watch.",
  examples,notes:[
    ["Model","Look for individual events, a stable rate and independent counts on disjoint regions."],
    ["Exposure","Multiply rate by time, length or area in consistent units."],
    ["Overlap","Subtract the common length when finding the union."],
    ["Empty","For a Poisson mean ~\\lambda~, use ~P(X=0)=e^{-\\lambda}~."],
    ["Repeat","Count independent empty windows using a binomial distribution."]
  ]
});
