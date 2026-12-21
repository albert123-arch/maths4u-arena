import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {ComplementModel} from "./public-complement-tools";

const {groups,cards,examples,section,ask}=lessonCards<ComplementModel>();
const bar="coBalance",table="coTable",plan="coPlan",single="prob-single-events",relative="prob-relative-frequency";

section("Exactly what is excluded?",single,12,[1,2,4,5],"State the event in words. Its complement must include every possible outcome outside it, with no overlap.",
  ["At least or fewer than","Let A mean at least three deliveries today. The complement means zero, one or two deliveries. If ~P(A)=0.72~, the chance of fewer than three is 1 − 0.72 = 0.28."]);
ask("Read the boundary","A delivery takes a positive whole number of days. Event A is delivery in fewer than five days. Which event is its complement?",bar,[7,3],"Five days or more",
  "Decide where exactly five days belongs.","The original event includes 1, 2, 3 and 4 days.","Every possible duration starting at 5 days lies outside A.",["More than five days","Exactly five days","Five days or more","At most five days"]);
ask("A ticket is drawn","Every ticket has the same chance. The probability of a prize is 7/16. Give the chance of no prize as a fraction in simplest form.",bar,[7,9],"9/16",
  "Write one as a fraction with denominator 16.","Prize and no prize cover all tickets.","16/16 − 7/16 = 9/16.","simplest");
ask("Satellites","A signal arrives on time with probability 0.985. Find the probability that it fails to arrive on time. Give a decimal.",bar,[197,3],0.015,
  "Align the decimal points with 1.000.","On time and not on time cover all outcomes.","1.000 − 0.985 = 0.015.");
ask("More than one alternative","A match must end in a win, a draw or a loss for the home side. The chance of a home win is 0.47 and the chance of a draw is 0.22. Give the probabilities of no home win and of a home loss, in order.",table,[47,22,31,1],[0.53,0.31],
  "No win includes a draw.","1 − 0.47 = 0.53 gives the chance of a draw or a loss.","Remove the draw. 0.53 − 0.22 = 0.31.","ordered");
ask("No gaps allowed","A fair die shows one of 1 to 6. Which events are the complement of rolling a multiple of 3? Select every correct description.",bar,[2,4],"Rolling 1, 2, 4 or 5|Rolling neither 3 nor 6",
  "List all six possibilities before removing any.","Multiples of 3 are 3 and 6.","Exactly 1, 2, 4 and 5 remain. An odd roll could still be 3.",["Rolling an odd number","Rolling 1, 2, 4 or 5","Rolling less than 3","Rolling neither 3 nor 6"]);

section("Which total belongs below?",relative,13,[6,8,9,11],"Make a frequency table, exclude one row and keep the sample size fixed. Decide whether the result describes a record or predicts a future trial.",
  ["Not late","A log has 8 early, 31 on time and 11 late arrivals. Of 50 recorded arrivals, 39 were not late. The relative frequency 39/50 is an estimate for the next similar arrival."]);
ask("Library returns","A complete log shows 18 books early (A), 42 on their due date (B) and 15 late (C). One entry is chosen uniformly. Give the probability it was not late.",table,[18,42,15,3],"4/5",
  "Exclude late entries only from the numerator.","Of 75 returns, 60 were early or on the due date.","60/75 reduces to 4/5.");
ask("Deadline wording","A bus was early on 11 days, exactly on time on 52 and late on 17. On what fraction of those days was it not exactly on time?",table,[11,52,17,2],"7/20",
  "Include both directions of error.","There are 11 + 17 = 28 days away from the exact time.","The whole record contains 80 days. 28/80 = 7/20.");
ask("Missing category","A machine sorts 160 components. It sends 104 to assembly (A), 36 to polishing (B) and the rest for recycling (C). Enter the missing frequency, then the probability a randomly chosen component avoids recycling.",table,[104,36,0,3],"20,7/8",
  "Restore the third row before using the table.","160 − 104 − 36 = 20 components go for recycling.","140 out of 160 avoid recycling, giving 7/8.","ordered");
ask("Sample or prediction?","A clinic recorded 24 walk-ins, 65 booked visits and 11 remote consultations. Which statements follow if one record is chosen uniformly?",table,[24,65,11,1],"The chance of a booked record is 0.65|The chance of a non-walk-in record is 0.76",
  "Separate what happened from what might happen next.","There are 100 records, with 65 booked visits and 76 records outside the walk-in group.",
  "These proportions describe this log exactly. They do not guarantee what the next 100 records will contain.",
  ["The chance of a booked record is 0.65","Exactly 11 of the next 100 visits will be remote","The chance of a non-walk-in record is 0.76","The chance of no remote record on a single draw is 0.11"]);
ask("Do the counts overlap?","A club has 60 members. Of these, 22 play chess, 28 play table tennis and 8 play both. How many play neither game?",table,[22,20,18,3],18,
  "Use A for all chess players, B for table tennis only and C for neither. Count the overlap once.","There are 14 chess only, 8 who play both and 20 table tennis only. That is 42 different players.","60 − 42 = 18 play neither.");
ask("A larger sample","A prototype failed 4 times in 25 trials and then 9 times in another 75 comparable trials. Estimate the probability that the next trial succeeds.",bar,[13,87],0.87,
  "Pool the failures before taking the complement.","The failure rate is (4 + 9)/(25 + 75) = 0.13.","The estimated success probability is 1 − 0.13 = 0.87.");

section("Predict the other count",relative,13,[12,13,15,16],"Write the two probabilities above a pair of bars. Multiply by the same number of trials and check that the expected counts sum to the total.",
  ["An expectation with a decimal","A printer jams with probability 0.03 per sheet. For 250 sheets the expected numbers with and without jams are 7.5 and 242.5. They sum to 250. Both actual counts must be integers."]);
ask("A packet passes","Each data packet is delivered with probability 0.96. Of 750 packets, how many are expected to fail to arrive?",plan,[96,750,1],30,
  "The missing share is 4%.","Find the failure probability 1 − 0.96 = 0.04.","750 × 0.04 = 30 expected failures.");
ask("Both sides of the booking list","Each of 180 ticket holders has probability 0.85 of attending. Give the expected numbers attending and absent, in that order.",plan,[85,180,0],[153,27],
  "Multiply the same total by 0.85 and by its complement.","The expected number attending is 180 × 0.85 = 153.","The remaining expectation is 180 − 153 = 27.","ordered");
ask("Incomplete predictions","Each of 45 parcels has a 6% chance of being delayed. Give the exact expected number that arrive without delay.",plan,[6,45,1],42.3,
  "Keep a decimal expectation.","The chance of avoiding delay is 94%.","45 × 0.94 = 42.3. A mean over many batches need not be a whole number.");
ask("Use a pilot count","In a sample of 80 light bulbs, 6 failed an inspection. The same process makes 600 new bulbs. Estimate how many of these will pass.",bar,[6,74],555,
  "Use the successful share of the first sample.","The pass rate is 74/80 = 37/40.","Multiply by 600 to obtain an estimate of 555 passes.");
ask("Forecast versus outcome","A website estimates that 28% of visitors will return. In a group of 350, exactly 240 do not return. Enter the expected number who do not return, then how many fewer than expected were observed.",plan,[28,350,1],[252,12],
  "Apply the complement to the original group.","The expected number who do not return is 0.72 × 350 = 252.","The observation is 252 − 240 = 12 lower.","ordered");

section("Work backwards",relative,13,[17,18,19,20],"Identify the missing factor in expected count = probability × number of trials. Verify each inverse calculation in the original context.",
  ["Recover the group size","The chance of a missed call is 0.08. An expected 12 misses means ~0.08n=12~, so n = 150 calls. Check that the expected 138 answered calls complete the total."]);
ask("How many invitations?","Each invited person has probability 0.76 of accepting. The organiser expects 36 people not to accept. How many people were invited?",plan,[76,100,1],150,
  "The 36 belong to the complementary event.","The probability of not accepting is 0.24.","Solve ~0.24n=36~ to get 150 invitations.");
ask("Infer the chance","Of 320 orders, 56 are expected to need no packaging. All orders have the same chance of needing packaging. Find that probability.",bar,[56,264],"33/40",
  "The predicted number needing packaging is the rest of the orders.","320 − 56 = 264 orders are expected to need packaging.","264/320 = 33/40.");
ask("A percentage from a forecast","A rail service expects 126 of 140 trains to avoid cancellation. Find the cancellation probability as a percentage. Enter just the number before the percent sign.",plan,[10,140,0],10,
  "First find the expected number cancelled.","The expected number is 140 − 126 = 14.","14/140 = 0.1, which is 10%.");
ask("An impossible target","A model assigns probability 1 to a successful operation. A planner wants a positive number of trials with exactly 5 expected failures under this model. Which conclusion is correct?",plan,[100,100,1],"No number of trials works",
  "Consider the failure probability before dividing.","Failure has probability zero. Every finite count n gives ~n\\times0=0~ expected failures.",
  "The equation ~0n=5~ has no solution. A different model would be needed.",["Use 5 trials","Use 100 trials","No number of trials works","Use 500 trials"]);

section("Exit check",single,9,[21,22,23],"Define the complement, use all rows and reverse an expected frequency.");
ask("Exit · include the boundary","A number is chosen uniformly from 1 to 25. Find the probability that it is not greater than 18.",bar,[7,18],"18/25",
  "Exactly 18 is included.","There are 18 acceptable numbers, from 1 through 18.","The probability is 18/25.");
ask("Exit · combine the rows","A school survey records 34 walkers (A), 28 cyclists (B) and 18 bus users (C). Each pupil gives one answer. A pupil is chosen at random from those surveyed. Give the probability that the pupil does not cycle.",table,[34,28,18,2],"13/20",
  "Keep all three travel groups in the denominator.","The non-cyclists total 34 + 18 = 52 out of 80.","52/80 reduces to 13/20.");
ask("Exit · recover the total","A factory estimates a 92% pass rate. There are 44 expected failures in a batch. How many items are in the batch?",plan,[92,250,1],550,
  "The failure rate is 8%.","The expected failure count is 0.08 times the batch size.","44 ÷ 0.08 = 550. Check that 506 passes and 44 failures total 550.");

export const complementDeck=assemble(course[43],groups,cards,{model:table,seed:[12,31,7,2]},{
  hook:"If a train is not on time, must it be late? Decide what counts as the opposite event before you calculate.",
  objective:"Find a complement, read the correct total from a table and calculate or reverse an expected frequency.",
  success:"I can identify every outcome outside an event and distinguish an exact recorded share from a prediction.",
  codes:"C8.1 / E8.1 · C8.2 / E8.2 · C8.3 / E8.3 (overlap)",
  homework:"Make a three-row table of 50 imaginary travel times grouped as under 10 minutes, 10 to 20 minutes inclusive and over 20 minutes. Predict the count outside the middle group in 250 similar journeys. Explain your assumption.",
  examples,
  notes:[
    ["Complement","The complement of A contains every outcome outside A. The two events cannot occur together and cover all possibilities. ~P(\\text{not }A)=1-P(A)~."],
    ["Boundary words","The opposite of at least k is less than k. The opposite of greater than k includes k itself."],
    ["Tables","Exclude a row from the favourable count while keeping every observation in the total. Use separate categories so that each observation is counted once."],
    ["Two expectations","If ~P(A)=p~ and there are n trials, the expected counts are ~np~ and ~n(1-p)~. Their sum is n."],
    ["Reverse","Divide an expected count by the corresponding positive probability to recover the total. A probability of zero gives expected count zero for every finite number of trials."],
    ["Evidence","A frequency table describes past observations. Predictions assume future conditions are comparable."]
  ]
});
