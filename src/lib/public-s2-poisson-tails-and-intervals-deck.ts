import {advancedLessons} from "./public-advanced-lessons";
import type {S2CountIntervalsModel} from "./public-s2-poisson-tails-and-intervals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2CountIntervalsModel>();
const a="s2CountIntervalsLower",b="s2CountIntervalsUpper",c="s2CountIntervalsBand",d="s2CountIntervalsOutside",e="s2CountIntervalsGiven";
const start=(...v:number[])=>[...v,0];

section("Locate the last included count",undefined,10,[1,2,4],
  "For a Poisson variable X, let ~p_j=P(X=j)~ and ~F(k)=P(X\\le k)~ for integer k. A lower tail includes every count from 0 to the last allowed integer. Thus ~F(k)=p_0+\\cdots+p_k~ for ~k\\ge0~, and ~F(k)=0~ below zero. The strict event ~X<k~ ends at ~k-1~.",
  ["Fewer than three messages","Let ~X\\sim\\mathrm{Po}(2)~. Fewer than three means 0, 1 or 2. The probability is ~e^{-2}(1+2+\\frac{2^2}{2!})=5e^{-2}\\approx0.6767~. Including a count of 3 would add another ~\\frac43e^{-2}~."]);
ask("The smallest lower tail","A counter shows at most zero arrivals. How many distinct whole counts satisfy this event?",
  a,start(0,0,0),1,"Zero is an allowed value of the count.",
  "The only non-negative integer at most zero is 0.",
  "There is exactly one possible count.");
ask("Last count on the card","A tally must be strictly below 3. What is the greatest possible tally?",
  a,start(3,0,1),2,"The boundary is excluded.",
  "The possible counts are 0, 1 and 2.",
  "The greatest included count is 2.");
ask("A short sum","For ~X\\sim\\mathrm{Po}(2)~, write ~P(X\\le2)=ce^{-2}~. Find c.",
  a,start(2,0,0),5,"Add the three factorial coefficients.",
  "The coefficients for 0, 1 and 2 are ~1,2,\\frac{2^2}{2!}~.",
  "They sum to ~1+2+2=5~.");
ask("Strictly below a threshold","A scanner reports a Poisson count of marks with mean 4. Find the probability of fewer than three marks to 4 decimal places.",
  a,start(3,1,1),"0.2381","Stop the sum at 2.",
  "The required probability is ~e^{-4}(1+4+8)=13e^{-4}~.",
  "The value ~0.238103\\ldots~ rounds to 0.2381.","precision");
ask("Translate a decimal cutoff","For an integer count X, which event agrees with ~X<2.7~?",
  a,start(2,1,0),"~X\\le2~","Locate the greatest integer strictly below 2.7.",
  "Two is allowed and three is excluded.",
  "Thus the lower tail is ~X\\le2~.",["~X\\le1~","~X\\le2~","~X\\le3~"]);

section("Subtract the correct complement",undefined,10,[6,7,9,10],
  "For an integer k, the complement of ~X\\ge k~ is ~X\\le k-1~. The complement of ~X>k~ is ~X\\le k~. Subtract the appropriate lower tail from 1. This includes all arbitrarily large counts even when a graph only displays a finite range.",
  ["Capacity of a charging station","Four chargers are available. With ~X\\sim\\mathrm{Po}(4)~ requests, a queue forms when ~X>4~. Now ~F(4)=e^{-4}(1+4+8+\\frac{64}6+\\frac{256}{24})\\approx0.6288~. The probability of a queue is ~1-F(4)\\approx0.3712~. With exactly four requests nobody waits."]);
ask("The full upper tail","Let ~X\\sim\\mathrm{Po}(2)~. What is ~P(X\\ge0)~?",
  b,start(0,0,0),1,"Check the support before summing.",
  "All possible counts are non-negative.",
  "The event includes the whole sample space, giving probability 1.");
ask("At least one interruption","A programme experiences a Poisson number of interruptions with mean 2. Find the probability of at least one interruption to 4 decimal places.",
  b,start(1,0,0),"0.8647","Exclude just one value.",
  "The probability of zero is ~e^{-2}~.",
  "Its complement is ~1-e^{-2}\\approx0.8647~.","precision");
ask("Choose a complement","A service desk receives at least three requests. Which lower tail is the complement?",
  b,start(3,1,0),"~X\\le2~","Exactly three belongs to the original event.",
  "The complement contains 0, 1 and 2 only.",
  "Therefore it is ~X\\le2~.",["~X\\le2~","~X\\le3~","~X\\ge4~"]);
ask("More than three","Under ~\\mathrm{Po}(4)~, calculate the probability of more than three arrivals to 4 decimal places.",
  b,start(3,1,1),"0.5665","Include three in the subtracted tail.",
  "Subtract ~F(3)=e^{-4}(1+4+8+\\frac{64}6)~ from 1.",
  "This gives ~1-\\frac{71}3e^{-4}\\approx0.5665~.","precision");
ask("Measure the missing bar","For ~X\\sim\\mathrm{Po}(2)~, give ~P(X\\ge3)-P(X>3)~ to 4 decimal places.",
  b,start(3,0,0),"0.1804","Compare the two sets of counts.",
  "Only the first event includes 3. The difference is ~P(X=3)~.",
  "This is ~e^{-2}\\frac{2^3}{3!}\\approx0.1804~.","precision");

section("Slide an interval of counts",undefined,11,[11,12,14,15],
  "Mark the smallest and largest included integers a and b. Add ~p_a~ through ~p_b~, or use ~P(a\\le X\\le b)=F(b)-F(a-1)~. The second lower tail removes everything strictly below a. For a narrow band, direct addition can be clearer.",
  ["A band with two strict endpoints","For ~X\\sim\\mathrm{Po}(2)~, the condition ~1<X<5~ allows 2, 3 and 4. Its probability is ~F(4)-F(1)~. Direct addition gives ~e^{-2}(2+\\frac43+\\frac23)=4e^{-2}\\approx0.5413~. This check catches accidental inclusion of either endpoint."]);
ask("Count the bars","For a non-negative integer X, how many counts satisfy ~0<X\\le3~?",
  c,start(2,0,0),3,"Write the allowed values explicitly.",
  "Zero is excluded but 3 is included.",
  "The values 1, 2 and 3 give three bars.");
ask("Locate both ends","Give the least and greatest integers in ~1<X<5~, in that order.",
  c,start(3,0,0),[2,4],"Move one integer inwards at each open end.",
  "The least integer greater than 1 is 2.",
  "The greatest integer less than 5 is 4.","ordered");
ask("Subtract two lower tails","If ~F(k)=P(X\\le k)~, write ~P(2\\le X\\le6)=F(6)-F(q)~. Find q.",
  c,start(4,1,1),1,"Keep the bar at 2.",
  "The unwanted lower part contains just 0 and 1.",
  "It is ~F(1)~, so ~q=1~.");
ask("Central band","The number of missing labels has distribution ~\\mathrm{Po}(2)~. Find the probability of 1 to 3 missing labels inclusive, to 4 decimal places.",
  c,start(2,0,0),"0.7218","Add the three point probabilities.",
  "The sum is ~e^{-2}(2+2+\\frac43)=\\frac{16}3e^{-2}~.",
  "It equals ~0.721788\\ldots~, giving 0.7218.","precision");
ask("A broader band","A Poisson count has mean 4. Calculate ~P(2\\le X\\le6)~ to 4 decimal places.",
  c,start(4,1,1),"0.7977","Subtract the lower tail ending at 1 from the tail ending at 6.",
  "Use ~e^{-4}\\sum_{k=2}^6\\frac{4^k}{k!}~. The sum before multiplying by the exponential is ~\\frac{392}{9}~.",
  "The resulting probability is ~0.7977478\\ldots~, giving 0.7977.","precision");

section("Separate two disjoint tails",undefined,10,[16,17,19],
  "Outside an inclusive band means strictly below its lower bound or strictly above its upper bound. These two events cannot occur together. Add their probabilities or subtract the entire band from 1. An absolute difference describes distance from a centre. Check equality at both edges.",
  ["An alarm on either side","A packing sensor reports ~X\\sim\\mathrm{Po}(4)~. It sounds when ~\\lvert X-4\\rvert>1~. The quiet counts are 3, 4 and 5. Their probability is ~e^{-4}(\\frac{64}6+\\frac{256}{24}+\\frac{1024}{120})\\approx0.5470~. Thus the alarm probability is approximately 0.4530."]);
ask("First count on the right","The acceptable counts are 1, 2 and 3. What is the smallest count in the unacceptable upper tail?",
  d,start(2,0,0),4,"The acceptable band includes both ends.",
  "The right-hand tail begins strictly above 3.",
  "Its smallest integer is 4.");
ask("Translate distance from four","Which event is equivalent to ~\\lvert X-4\\rvert>2~ for a non-negative integer X?",
  d,start(4,1,1),"~X\\le1~ or ~X\\ge7~","The two points exactly 2 units away are excluded.",
  "The condition gives ~X<2~ or ~X>6~.",
  "On the integers the two tails are ~X\\le1~ or ~X\\ge7~.",["~2\\le X\\le6~","~X\\le1~ or ~X\\ge7~","~X\\le2~ or ~X\\ge6~"]);
ask("Outside the middle","For ~X\\sim\\mathrm{Po}(2)~, evaluate ~P(X<2\\text{ or }X>4)~ to 4 decimal places.",
  d,start(3,0,0),"0.4587","The excluded counts run from 2 to 4 inclusive.",
  "Their probability is ~e^{-2}(2+\\frac43+\\frac23)=4e^{-2}~.",
  "Subtraction gives ~1-4e^{-2}\\approx0.4587~.","precision");
ask("Wide tolerance","A machine rejects a batch if its count lies outside 2 to 6 inclusive. For a Poisson mean of 4, find the rejection probability to 4 decimal places.",
  d,start(4,1,1),"0.2023","Subtract the probability of all five acceptable counts.",
  "The acceptable probability is ~e^{-4}\\sum_{k=2}^6\\frac{4^k}{k!}=0.7977478\\ldots~.",
  "The rejection probability is ~0.2022521\\ldots~, giving 0.2023.","precision");
ask("Clip at zero","A count is acceptable if ~\\lvert X-1\\rvert\\le2~. How many non-negative integers are acceptable?",
  d,start(1,0,1),4,"Form the interval and intersect with the support.",
  "The inequality gives ~-1\\le X\\le3~, but −1 is impossible.",
  "The four possible counts are 0, 1, 2 and 3.");

section("Restrict the sample space",undefined,12,[21,22,24,26],
  "If an observer is told that event B has happened, calculate ~P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}~ for ~P(B)>0~. Keep only the counts allowed by B and rescale their probabilities to sum to 1. If A lies entirely inside B the numerator is simply ~P(A)~.",
  ["Only busy intervals are logged","A gate has ~X\\sim\\mathrm{Po}(2)~ arrivals per interval. The log stores only intervals with an arrival. Among logged intervals the chance of exactly two is ~\\frac{2e^{-2}}{1-e^{-2}}\\approx0.3130~. The original probability ~2e^{-2}~ would include empty intervals in its reference population."]);
ask("A count excluded by the log","A log retains intervals with at least one arrival. Given that an interval was retained, find the probability of exactly zero arrivals.",
  e,start(0,0,0),0,"Test the intersection first.",
  "A retained interval cannot have zero arrivals.",
  "The intersection is empty, giving conditional probability 0.");
ask("Choose the reference group","For ~X\\sim\\mathrm{Po}(2)~, which denominator is required for ~P(X=2\\mid X\\ge1)~?",
  e,start(2,0,0),"~1-e^{-2}~","Use the probability of the given information.",
  "The condition excludes only the zero count.",
  "Its probability is ~1-P(X=0)=1-e^{-2}~.",["~2e^{-2}~","~1-3e^{-2}~","~1-e^{-2}~"]);
ask("Three arrivals in a busy interval","A Poisson variable has mean 2. Find ~P(X=3\\mid X\\ge1)~ to 4 decimal places.",
  e,start(3,0,0),"0.2087","The numerator is one point probability.",
  "Divide ~\\frac43e^{-2}~ by ~1-e^{-2}~.",
  "This gives ~0.208690\\ldots~, so enter 0.2087.","precision");
ask("A stricter recording rule","For ~X\\sim\\mathrm{Po}(4)~, find ~P(X=2\\mid X\\ge2)~ to 4 decimal places.",
  e,start(2,1,1),"0.1613","Remove zero and one from the reference group.",
  "The numerator is ~8e^{-4}~. The denominator is ~1-5e^{-4}~.",
  "Their ratio is approximately 0.1613.","precision");
ask("Cancel an exponential","For ~X\\sim\\mathrm{Po}(2)~, find ~P(X=3\\mid 2\\le X\\le4)~ as a fraction.",
  e,start(3,0,1),"1/3","Sum three terms below the fraction bar.",
  "Cancel the common exponential to obtain ~\\frac{4/3}{2+4/3+2/3}~.",
  "This equals ~\\frac{4/3}{4}=\\frac13~.");
ask("Conditional comparison","Let ~X\\sim\\mathrm{Po}(2)~. Given that the count is either 1 or 2, find the probability it is 1.",
  e,start(1,0,0),"1/2","Compare the two allowed masses.",
  "The probabilities are ~2e^{-2}~ and ~2e^{-2}~, so the two outcomes have equal weight.",
  "Dividing either weight by the sum gives ~\\frac12~.");
ask("Partly overlapping events","For ~X\\sim\\mathrm{Po}(4)~, find ~P(X\\le2\\mid X\\ge1)~ to 4 decimal places.",
  e,start(3,1,0),"0.2239","Keep only counts in both events in the numerator.",
  "The common counts are 1 and 2. Their total probability is ~12e^{-4}~.",
  "Divide by ~1-e^{-4}~ to obtain 0.2239 to four decimal places.","precision");

section("Exit check",undefined,7,[28,29,30],
  "Before computing, put the event on an integer line. Mark the last count below a cutoff, test both ends of any band, and name the reference population when a condition is given. Use exact probabilities in every intermediate step.",
  ["A strict lower edge","With ~X\\sim\\mathrm{Po}(4)~, the mixed band ~2<X\\le5~ contains 3, 4 and 5. Hence ~P(2<X\\le5)=F(5)-F(2)\\approx0.5470~. An inclusive lower edge would add ~8e^{-4}~."]);
ask("Exit · end a sum","For ~X\\sim\\mathrm{Po}(4)~, the event ~X<4~ ends at which count?",
  a,start(4,1,1),3,"Exclude the given boundary.",
  "The included counts start at 0 and are less than 4.",
  "Their last value is 3.");
ask("Exit · exceed a limit","For ~X\\sim\\mathrm{Po}(2)~, find ~P(X\\ge2)~ to 4 decimal places.",
  b,start(2,0,0),"0.5940","Subtract the probabilities for zero and one.",
  "The unwanted probability is ~3e^{-2}~.",
  "Hence ~1-3e^{-2}=0.593994\\ldots~, giving 0.5940.","precision");
ask("Exit · restrict the count","For ~X\\sim\\mathrm{Po}(4)~, find ~P(X=4\\mid 3\\le X\\le5)~.",
  e,start(4,1,0),"5/14","Compare the three probabilities to the middle one.",
  "Since ~p_3=p_4~ and ~p_5=\\frac45p_4~, the conditional probability is ~\\frac{1}{1+1+4/5}~.",
  "This simplifies to ~\\frac5{14}~.");

export const s2CountIntervalsDeck=assemble(advancedLessons.find(l=>l.id==="s2CountIntervals")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"How much can one word such as more or fewer change a probability?",
  objective:"Translate count boundaries, combine Poisson probabilities and identify the correct conditional sample space.",
  success:"I can mark the included counts, subtract the right tail and explain any change of denominator.",
  codes:"9709 Probability & Statistics 2 · 6.1 · The Poisson distribution",
  homework:"A laboratory receives a Poisson number of samples with mean 4 each hour. Find the probabilities of fewer than three samples and of a count outside the inclusive interval 2 to 6. Among hours with at least two samples, find the chance of exactly four. Give all probabilities to four decimal places.",
  examples,notes:[
    ["Lower tail","~F(k)=P(X\\le k)~ and ~P(X<k)=F(k-1)~."],
    ["Upper tail","~P(X\\ge k)=1-F(k-1)~."],
    ["Band","~P(a\\le X\\le b)=F(b)-F(a-1)~ for integer bounds."],
    ["Outside","Add disjoint tails or subtract the inside probability from 1."],
    ["Condition","Divide the probability of the intersection by the probability of the condition."]
  ]
});
