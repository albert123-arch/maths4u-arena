import {advancedLessons} from "./public-advanced-lessons";
import type {S2CountEventsModel} from "./public-s2-poisson-probabilities-and-count-events-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2CountEventsModel>();
const a="s2CountEventsCount",b="s2CountEventsWindow",c="s2CountEventsMass",d="s2CountEventsRatio",e="s2CountEventsMatch";
const start=(...v:number[])=>[...v,0];

section("What exactly is being counted?",undefined,10,[1,2,4],
  "Let X count arrivals in one fixed interval. The notation ~X\\sim\\mathrm{Po}(\\lambda)~ means that X has a Poisson distribution with mean ~\\lambda>0~. A count can be 0, 1, 2 and so on. The mean may be fractional. An event such as ~X=2~ either occurs or does not occur on a particular trial. Its probability describes how often to expect a match over many similar trials.",
  ["One event in several windows","A wildlife sensor records 0, 2, 3, 2 and 1 visits in five equal windows. For the event of exactly two visits the indicators are 0, 1, 0, 1 and 0. The observed proportion is ~\\frac25~. The sample mean count is ~\\frac85~. These describe different features of the observations."]);
ask("Match a count","The target is exactly two arrivals. A counter shows zero. Enter 1 if the event occurs and 0 otherwise.",
  a,start(0,0,0),0,"Compare the observed count with the target.",
  "Here ~X=0~ whereas the target requires ~X=2~.",
  "These are different, so the indicator is 0.");
ask("Mean or observation?","A Poisson model has mean 5 arrivals per interval. Two arrivals are observed. Enter the observed count, then the mean.",
  a,start(2,0,1),[2,5],"Identify a single measurement and a long-run average.",
  "The instrument recorded two arrivals, so the realised value is 2.",
  "The model parameter stays at 5. The ordered pair is ~2,5~.","ordered");
ask("A fractional mean","A Poisson variable counts faults on a cable. Its mean is 2.4. Which observation is possible?",
  a,start(4,1,0),"4 faults","Inspect the support of a count.",
  "Each observed number is a non-negative integer. A mean of 2.4 is allowed.",
  "Of the choices only 4 is a possible observed count.",["−1 faults","2.4 faults","4 faults"]);
ask("Build a match card","Seven windows give counts 4, 2, 1, 4, 4, 0, 2. Find the proportion of windows matching the event ~X=4~.",
  a,start(4,1,1),"3/7","Score each observation with 0 or 1.",
  "Windows 1, 4 and 5 match. Their indicators sum to 3.",
  "There are 7 windows, so the observed proportion is ~\\frac37~.");
ask("An impossible value","A gate counts whole vans in one hour. Under a Poisson model with mean 4, what is the probability of exactly 4.5 vans?",
  a,start(0,1,0),0,"Check whether the number belongs to the sample space.",
  "A whole-van count has values in ~\\{0,1,2,\\ldots\\}~.",
  "The event ~X=4.5~ is impossible, so its probability is 0.");

section("Set the mean for one window",undefined,10,[6,7,9,10],
  "For a constant mean rate r per unit time, the expected count over t time units is ~\\lambda=rt~. Express t in the same unit used by the rate. In the Poisson model, the probability of no events is ~e^{-\\lambda}~. A longer interval raises the mean and reduces the chance of an empty interval.",
  ["A quiet microphone","A microphone detects an average of 15 clicks per hour. Over 6 minutes the mean is ~15\\times\\frac6{60}=1.5~. With a Poisson model the probability of silence is ~e^{-1.5}\\approx0.2231~. Using 15 in this exponent would describe a whole hour."]);
ask("Start the observation","Arrivals have constant mean rate 0.25 per minute. What is the expected number exactly when a new counting window opens, before any time has elapsed?",
  b,start(0,0,0),0,"The window has length zero.",
  "The expected count over t minutes is ~0.25t~.",
  "At ~t=0~ the expected count is 0.");
ask("Six minutes of clicks","A detector records a mean of 0.25 clicks per minute. Find the expected count over 6 minutes.",
  b,start(6,0,0),"3/2","Multiply by the window length.",
  "The mean for that window is ~0.25\\times6~.",
  "This is ~1.5=\\frac32~ clicks.");
ask("Convert a rate","Thirty parcels arrive per hour on average. Find the mean count over 6 minutes at this rate.",
  b,start(6,1,1),3,"Convert the time to hours or the rate to minutes.",
  "The mean rate per minute is ~\\frac{30}{60}=0.5~.",
  "The expected count is ~0.5\\times6=3~.");
ask("An empty interval","Calls follow a Poisson model with mean rate 0.25 per minute. Find the probability of no calls in 8 minutes, to 4 decimal places.",
  b,start(8,0,0),"0.1353","Find the mean before using the exponential.",
  "The mean is ~0.25\\times8=2~.",
  "The empty-window probability is ~e^{-2}=0.135335\\ldots~, giving 0.1353.","precision");
ask("Design a window","A sensor averages 0.5 arrivals per minute. How many minutes give an empty-window probability of ~e^{-6}~ under the Poisson model?",
  b,start(12,1,0),12,"Compare the exponents.",
  "The model gives ~e^{-0.5t}=e^{-6}~, so ~0.5t=6~.",
  "The window length is ~t=12~ minutes.");

section("Calculate a point probability",undefined,11,[11,12,14,15],
  "For ~X\\sim\\mathrm{Po}(\\lambda)~ and an integer ~k\\ge0~, write ~p_k=P(X=k)=e^{-\\lambda}\\frac{\\lambda^k}{k!}~. Here ~k!=1\\times2\\times\\cdots\\times k~ for positive k and ~0!=1~. The exponential uses the mean. The power and factorial use the requested count. Keep full precision until the final answer.",
  ["Four flaws on a tile","With mean 2 flaws per tile, ~P(X=4)=e^{-2}\\frac{2^4}{4!}=\\frac23e^{-2}~. The answer is ~0.0902~ to four decimal places. This is the height of the single bar at 4. Bars at 0 through 3 describe different counts."]);
ask("Evaluate the factorial convention","In the formula for ~P(X=0)~, which value belongs in the denominator ~0!~?",
  c,start(0,0,0),1,"Use the empty product convention.",
  "The identity ~1!=1\\times0!~ must hold.",
  "Since ~1!=1~, the value of ~0!~ is 1.");
ask("Coefficient before the exponential","For ~X\\sim\\mathrm{Po}(2)~, write ~P(X=3)=ce^{-2}~. Find c.",
  c,start(3,0,1),"4/3","Form the power divided by the factorial.",
  "The coefficient is ~\\frac{2^3}{3!}=\\frac86~.",
  "Simplifying gives ~c=\\frac43~. The full probability also includes the exponential.");
ask("Select one bar","A counting model has mean 4. Which expression gives the Poisson probability of exactly two events?",
  c,start(2,1,0),"~e^{-4}\\frac{4^2}{2!}~","Keep the roles of the mean and count separate.",
  "The mean 4 determines the negative exponent and the base of the power.",
  "The count 2 determines the exponent of 4 and the factorial, giving ~e^{-4}\\frac{4^2}{2!}~.",["~e^{-2}\\frac{2^4}{4!}~","~e^{-4}\\frac{4^2}{2!}~","~e^{-4}\\frac{4^2}{4!}~"]);
ask("Read a small cluster","A slide contains a Poisson number of specks with mean 5. Calculate the probability of exactly 6 specks, to 4 decimal places.",
  c,start(6,1,1),"0.1462","Use the single term at 6.",
  "The probability is ~e^{-5}\\frac{5^6}{6!}=e^{-5}\\frac{15625}{720}~.",
  "Its value is ~0.146222\\ldots~, so enter 0.1462.","precision");
ask("A single arrival","For ~X\\sim\\mathrm{Po}(1)~, find ~P(X=1)~ to 4 decimal places.",
  c,start(1,0,0),"0.3679","A power of 1 remains 1.",
  "The formula gives ~e^{-1}\\frac{1^1}{1!}=e^{-1}~.",
  "The value ~0.367879\\ldots~ rounds to 0.3679.","precision");

section("Move to the next count",undefined,10,[16,17,19],
  "Divide consecutive probabilities to cancel their common factors. Since ~(k+1)!=(k+1)k!~, the result is ~\\frac{p_{k+1}}{p_k}=\\frac{\\lambda}{k+1}~. A ratio above 1 means a taller next bar. A ratio of 1 means a tie. Start at ~p_0=e^{-\\lambda}~ to build a short table without repeatedly evaluating factorials.",
  ["Two bars can share the peak","For mean 3, the first four multipliers are ~3,\\frac32,1,\\frac34~. Hence ~p_2=p_3=\\frac92e^{-3}\\approx0.2240~. The sequence rises up to count 2, stays level for one step and then falls. The two most likely counts are 2 and 3."]);
ask("From zero to one","A Poisson variable has mean 3. Find the ratio ~P(X=1)/P(X=0)~.",
  d,start(0,0,0),3,"Use the multiplier with ~k=0~.",
  "The common exponential cancels.",
  "The ratio is ~\\frac3{0+1}=3~.");
ask("Test a tie","For a Poisson count with mean 3, calculate ~p_3/p_2~.",
  d,start(2,0,0),1,"Use the next count in the denominator.",
  "Divide ~3^3/3!~ by ~3^2/2!~.",
  "The ratio is ~\\frac33=1~, so the heights match.");
ask("A first drop","Under a Poisson model with mean 6.5, find the ratio ~p_7/p_6~ as a fraction.",
  d,start(6,1,1),"13/14","Replace 6.5 by an exact fraction.",
  "The ratio is ~\\frac{6.5}{7}~.",
  "This is ~\\frac{13}{14}<1~, so the bar at 7 is shorter.");
ask("Use a previous term","For mean 3.5, ~p_4=ae^{-3.5}~ and ~p_5=be^{-3.5}~. Find ~b/a~.",
  d,start(4,0,1),"7/10","The common exponential is unchanged.",
  "The next multiplier is ~\\frac{3.5}5~.",
  "Hence ~\\frac ba=\\frac7{10}~.");
ask("Name both modes","A count has distribution ~\\mathrm{Po}(6)~. Enter the two most likely counts in increasing order.",
  d,start(5,1,0),[5,6],"Look for a multiplier of 1 between rising and falling terms.",
  "The ratio ~6/(k+1)~ exceeds 1 for ~k<5~, equals 1 at ~k=5~ and is less than 1 afterwards.",
  "Therefore ~p_5=p_6~ are the two largest probabilities and the counts are 5 and 6.","ordered");

section("Match and audit a probability card",undefined,12,[21,22,24,26],
  "A card showing a decimal can be checked by substituting its proposed count and mean. Use the recurrence to inspect neighbouring bars. Round once at the end and check that the same displayed probability does not fit another candidate. Account for the width of the time or space window before comparing two cards.",
  ["Find the matching label","A Poisson variable has mean 2.5. Candidate counts 2, 3 and 4 have probabilities ~\\frac{2.5^2}{2}e^{-2.5}~, ~\\frac{2.5}{3}p_2~ and ~\\frac{2.5}{4}p_3~. They give 0.2565, 0.2138 and 0.1336 to four decimal places. The card 0.2138 belongs to count 3."]);
ask("Label a missing card","For mean 2.5, a Poisson card shows 0.2138 to four decimal places. Which count from 2, 3 and 4 matches it?",
  e,start(0,0,0),3,"Compare exact values before rounding.",
  "The probabilities for 2, 3 and 4 are approximately 0.2565, 0.2138 and 0.1336.",
  "The middle candidate is the match, so the count is 3.");
ask("Verify a new card","A Poisson model has mean 4.5 events in a shift. Find the chance of exactly five events to 4 decimal places.",
  e,start(5,1,1),"0.1708","Enter 4.5 as the mean and 5 as the count.",
  "The expression is ~e^{-4.5}\\frac{4.5^5}{120}~.",
  "The result is ~0.170826\\ldots~, which rounds to 0.1708.","precision");
ask("Compare two labels","A ~\\mathrm{Po}(4.5)~ card at 3 events is followed by a card at 4 events. By what factor is the first probability multiplied?",
  e,start(3,1,0),"9/8","Advance once using the recurrence.",
  "The multiplier from 3 to 4 is ~\\frac{4.5}4~.",
  "This equals ~\\frac98~ and the second probability is larger.");
ask("Repair a swapped parameter","A model has mean 2.5. To calculate ~P(X=5)~ a student uses ~e^{-5}\\frac{5^{2.5}}{2.5!}~. Give the correct base of the power and the integer in the factorial, in order.",
  e,start(5,0,1),["5/2",5],"Write the formula with symbols before inserting numbers.",
  "Use ~e^{-\\lambda}\\lambda^k/k!~ with ~\\lambda=2.5~ and ~k=5~.",
  "The correct expression is ~e^{-2.5}\\frac{2.5^5}{5!}~, so the entries are 2.5 and 5.","ordered");
ask("Identify a larger probability","With mean 4.5, which count has the larger Poisson probability, 4 or 5? Enter the count.",
  e,start(4,1,1),4,"Compare consecutive terms by division.",
  "Here ~p_5/p_4=4.5/5=0.9~.",
  "Since this is below 1, the larger probability belongs to 4.");
ask("Calibrate the printed card","Events occur at a mean rate of 10 per hour. In a 15-minute window find the Poisson probability of exactly 3 events, to 4 decimal places.",
  e,start(3,0,0),"0.2138","Scale the rate to one quarter of an hour first.",
  "The mean is ~10\\times\\frac{15}{60}=2.5~.",
  "Thus ~P(X=3)=e^{-2.5}\\frac{2.5^3}{6}=0.213763\\ldots~, giving 0.2138.","precision");
ask("Catch a rounding error","For a Poisson mean of 2.5, which method gives the most reliable four-decimal value of ~p_5~?",
  e,start(2,0,1),"Keep unrounded terms until the final value","Check what information each method discards.",
  "Repeated rounding changes the terms and a different mean changes the model.",
  "Retaining full precision gives ~e^{-2.5}2.5^5/120\\approx0.0668~.",["Keep unrounded terms until the final value","Round every multiplier to one decimal place","Replace the mean by the nearest integer"]);

section("Exit check",undefined,7,[28,29,30],
  "State what X counts, specify the interval and write the Poisson mean for that interval. For exactly k events take one term. For a comparison of adjacent terms use the ratio with denominator ~k+1~. Check that any proposed count is an integer and the probability lies between 0 and 1.",
  ["A final consistency test","A sensor averages 18 arrivals per hour. A ten-minute slot has mean 3. The probability of exactly two is ~e^{-3}\\frac{3^2}{2!}\\approx0.2240~. The next probability is equal because the ratio is ~\\frac33=1~. The count of three has the same probability despite being a different event."]);
ask("Exit · match the units","A delivery point averages 30 arrivals per hour. Find the mean count for an 8-minute interval at that rate.",
  b,start(8,1,0),4,"Use hours consistently.",
  "Eight minutes equals ~\\frac8{60}~ of an hour.",
  "The mean is ~30\\times\\frac8{60}=4~.");
ask("Exit · write a coefficient","For ~X\\sim\\mathrm{Po}(4)~, give the value of ~P(X=2)/e^{-4}~.",
  c,start(2,1,0),8,"Cancel the exponential in the formula.",
  "The remaining factor is ~\\frac{4^2}{2!}~.",
  "This is ~\\frac{16}{2}=8~.");
ask("Exit · compare two counts","A Poisson count has mean 6. Give the ratio of the probability of seven to the probability of six.",
  d,start(6,1,0),"6/7","Use the count you are moving to.",
  "Applying the recurrence with ~k=6~ gives ~p_7/p_6=\\frac6{6+1}~.",
  "The required ratio is ~\\frac67~.");

export const s2CountEventsDeck=assemble(advancedLessons.find(l=>l.id==="s2CountEvents")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a count of two and a count of three be equally likely?",
  objective:"Match a count to its observation window, calculate an exact Poisson probability and compare adjacent counts.",
  success:"I can distinguish the mean from a count, select the right factorial and check a probability card independently.",
  codes:"9709 Probability & Statistics 2 · 6.1 · The Poisson distribution",
  homework:"A receiver records a Poisson number of pings at a mean rate of 24 per hour. Set up the distribution for a ten-minute window. Calculate the probabilities of exactly three and exactly four pings to four decimal places. Explain any equality and find the ratio of the probability of five pings to that of four.",
  examples,notes:[
    ["Counts","Observations are non-negative integers. The mean may be fractional."],
    ["Window","For constant mean rate r over duration t, use ~\\lambda=rt~."],
    ["Exact event","~p_k=e^{-\\lambda}\\frac{\\lambda^k}{k!}~ with ~0!=1~."],
    ["Next bar","~p_{k+1}=p_k\\frac{\\lambda}{k+1}~."],
    ["Accuracy","Keep unrounded values for all intermediate terms."]
  ]
});
