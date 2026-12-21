import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {TheoryModel} from "./public-theory-tools";

const {groups,cards,examples,section,ask}=lessonCards<TheoryModel>();
const cardsLab="thCards",bag="thBag",wheel="thWheel",single="prob-single-events";

section("Count the outcomes",single,12,[1,2,4],"List each possible result once. Use a fraction of the outcomes only after checking that they have equal chances.",
  ["One ticket each","Eight identical tickets are numbered 1 to 8 and mixed well. The multiples of 3 are 3 and 6. The chance of drawing one is ~2/8=1/4~. Each ticket contributes one equal share."]);
ask("Equal chances?","When is counting favourable outcomes and dividing by the total number of outcomes justified? Select every model that has equally likely individual outcomes as described.",bag,[3,2,1],"One ticket from a well-mixed set of identical tickets|One sector on a fair spinner with equal sectors",
  "Check the chance of each outcome in the proposed list.","Identical mixed tickets and equal sectors on a fair spinner give equal shares.",
  "Three symbols on unequal numbers of counters can have different chances. A loaded die can favour a face.",
  ["One ticket from a well-mixed set of identical tickets","One sector on a fair spinner with equal sectors","One symbol from three symbols with different counter counts","One face of a die loaded to favour six"]);
ask("Numbered lockers","Choose a locker number uniformly from 1 to 18. Find the probability that the number is a multiple of 4. Give a fraction in simplest form.",cardsLab,[18,1,4,0],"2/9",
  "List the multiples up to 18.","The favourable numbers are 4, 8, 12 and 16.","Four out of 18 gives 2/9.","simplest");
ask("Prime labels","A card is chosen at random from 15 equally likely cards numbered 1 to 15. Give the probability of a prime number.",cardsLab,[15,2,4,0],"2/5",
  "One is not prime.","The primes are 2, 3, 5, 7, 11 and 13.","The probability is 6/15 = 2/5.");
ask("Squares or factors?","A fair draw selects an integer from 1 to 20 inclusive. Give the probability of a square number and then the probability of a factor of 20.",cardsLab,[20,3,20,0],"1/5,3/10",
  "Write two separate lists. Change the rule from Squares to Factors.","The squares are 1, 4, 9 and 16, giving 4/20 = 1/5.",
  "The factors are 1, 2, 4, 5, 10 and 20. Their probability is 6/20 = 3/10.","ordered");

section("Repeated symbols",single,12,[5,6,8],"Separate individual objects from the labels they carry. Test what changes when you add just one counter.",
  ["Different chances for two letters","A bag contains equal-sized tiles stamped M, M, M, N. A uniform draw gives each tile a quarter chance. Three tiles carry M, so ~P(M)=3/4~."]);
ask("Button bag","There are 5 circle counters, 3 triangle counters and 2 square counters. Every counter is equally likely to be picked. Give the probability of a triangle.",bag,[5,3,2],"3/10",
  "There are three labels but more than three objects.","The number of counters is 5 + 3 + 2 = 10.","Three have a triangle, giving 3/10.");
ask("Add one counter","A bag contains 4 circle counters and 5 triangle counters. Add one more circle counter. With a uniform draw, give the circle probability before and after the addition.",bag,[4,5,0],"4/9,1/2",
  "Update both parts of the fraction.","At first the chance is 4/9.","After the addition there are 5 circles in 10 counters. The new chance is 1/2.","ordered");
ask("Letter tiles","Nine identical tiles carry one letter each of the word STATISTIC. One tile is chosen uniformly. Give the probability that it shows T or I.",bag,[3,2,4],"5/9",
  "Treat the first two rows in the lab as T and I.","The word contains 3 copies of T and 2 copies of I.","Five of the nine tiles qualify. The probability is 5/9.");
ask("Build the bag","A bag contains 6 circle counters, 3 triangle counters and some square counters. The probability of a square on a fair draw must be 1/4. How many square counters should the bag contain?",bag,[6,3,1],3,
  "The other nine counters form three quarters of the bag.","Three equal shares contain 9 counters, so one share contains 3.","With 3 squares the chance is 3/12 = 1/4.");

section("Sectors and predictions","prob-relative-frequency",14,[9,10,11,12],"Assign one share to each equal sector. Compare the predicted number of hits with a simulated sample.",
  ["Test a spinner","On a fair wheel with twelve equal sectors, three marked X give ~P(X)=3/12=1/4~. Over 80 spins the expected count is 20. A short experiment can produce a different proportion."]);
ask("Three letters, twelve sectors","A fair spinner has 12 equal sectors. Five are labelled A, four B and the rest C. Give the probabilities of A, B and C in order.",wheel,[5,4,0],"5/12,1/3,1/4",
  "Count C by subtraction.","There are 12 − 5 − 4 = 3 sectors marked C.","Divide each count by 12. The chances are 5/12, 4/12 = 1/3 and 3/12 = 1/4.","ordered");
ask("An unexpected dozen","On a fair twelve-sector wheel with 5 A sectors and 4 B sectors, use Spin 12. This sample gives A twice. Enter the theoretical probability of A, then its observed relative frequency.",wheel,[5,4,0],"5/12,1/6",
  "Use the sector count for one value and the experimental tally for the other.","The model has 5 favourable sectors out of 12, so the probability is 5/12.","Two observed hits in 12 spins give 2/12 = 1/6. One sample does not change the model.","ordered");
ask("Equalise the chances","A fair wheel of twelve equal sectors uses A, B and C. It has 6 sectors marked A, 4 marked B and 2 marked C. Which change gives each letter the same chance?",wheel,[6,4,2],"Change two A sectors to C",
  "Each label needs one third of the wheel.","Equal chances require 4 sectors per label. B is already correct.","Move the 2 surplus A sectors to C, giving 4, 4 and 4.",["Change two A sectors to C","Change two B sectors to C","Change one A sector to C","Change one C sector to B"]);
ask("Work backwards","A fair wheel has twelve equal sectors and a whole number of winning sectors. It gives an expected 35 wins in 84 spins. How many winning sectors does it have?",wheel,[4,4,0],5,
  "First recover the probability per spin.","The success probability is 35/84 = 5/12.","Five of the twelve sectors must win.");

section("Count the other outcomes",single,13,[13,14,15,16],"Try counting the opposite event first. Check that the two probabilities add to 1.",
  ["Two ways to count","Among 1 to 10, the multiples of 5 are 5 and 10. Eight cards avoid these two numbers. Their chance is ~8/10=1-2/10=4/5~."]);
ask("Leave out a set","One of the first 24 positive integers is drawn with each integer equally likely. Give the probability that it is not a multiple of 6.",cardsLab,[24,1,6,0],"5/6",
  "List the four multiples, then switch to Other cards.","The multiples 6, 12, 18 and 24 account for 4/24 of the outcomes.","The remaining chance is 20/24 = 5/6.");
ask("No square symbol","A bag contains 8 circles, 5 triangles and 7 squares on otherwise identical counters. One counter is drawn fairly. Give the chance of avoiding a square.",bag,[8,5,7],"13/20",
  "Add the two acceptable counts or subtract the excluded probability.","There are 20 counters, including 7 squares.","The other 13 give a probability of 13/20.");
ask("Read a complement","A fair wheel has 2 sectors labelled A, 3 labelled B and 7 labelled C. All twelve sectors are equal. Which expressions give the probability that the result is not B?",wheel,[2,3,0],"1 − 3/12|2/12 + 7/12|3/4",
  "Either A or C can appear.","There are 2 + 7 = 9 sectors that avoid B.","9/12 = 3/4. Subtracting 3/12 from 1 gives the same value.",["1 − 3/12","2/12 + 7/12","3/4","1 − 7/12"]);
ask("Extended · adjust the game","A fair draw uses cards numbered from 1 to n. A player wins on a multiple of 4. There are exactly five winning cards and the chance of losing is 7/9. Which conclusion follows?",cardsLab,[22,1,4,0],"No whole number of cards works",
  "Recover the winning chance before using the count.","The chance of winning must be 2/9. Hence ~5/n=2/9~ would give n = 22.5.",
  "A count must be whole. Neither 22 nor 23 produces the stated probability.",["Use 20 cards","Use 22 cards","Use 23 cards","No whole number of cards works"]);

section("Exit check",single,9,[17,18,19],"State the equally likely outcomes, count the event and check a prediction.");
ask("Exit · factors","One integer is chosen uniformly from 1 to 12. Give the probability that it is a factor of 12 in simplest fractional form.",cardsLab,[12,4,12,0],"1/2",
  "Remember 1 and 12.","The factors are 1, 2, 3, 4, 6 and 12.","Six out of twelve is 1/2.","simplest");
ask("Exit · avoid a mark","A bag has 7 circles, 4 squares and 5 triangles on counters of equal chance. Give the probability that the symbol is not a circle.",bag,[7,5,4],"9/16",
  "Remove the 7 circles from the count, keeping the full total in the denominator.","There are 16 counters in all. Nine avoid a circle.","The probability is 9/16.");
ask("Exit · expect a letter","A fair spinner has 12 equal sectors. Four show A, three show B and the rest show C. In 96 independent spins how many C results are expected?",wheel,[4,3,0],40,
  "Count the remaining sectors.","There are 5 sectors labelled C, so the chance is 5/12.","96 × 5/12 = 40 expected C results.");

export const theoryDeck=assemble(course[42],groups,cards,{model:wheel,seed:[5,4,0]},{
  hook:"Three letters appear on a spinner. Is one third a good prediction for each letter? Decide what has to be equally likely before you divide.",
  objective:"Find theoretical probabilities by counting equally likely outcomes and compare them with experimental results.",
  success:"I can explain the denominator, calculate the probability of an opposite event and test a prediction without assuming that a small sample must match it.",
  codes:"C8.1 / E8.1 · C8.2 / E8.2",
  homework:"Design two twelve-sector wheels with the same probability of B but different probabilities of A. Predict the expected counts for 60 spins, run each design and explain any differences.",
  examples,
  notes:[
    ["Equally likely","For a finite set of equally likely outcomes, divide the number in the event by the total number of outcomes."],
    ["Labels","Repeated symbols can have unequal probabilities. Count the individual counters or equal sectors first."],
    ["Other outcomes","The outcomes in an event and those outside it partition all possibilities. Their probabilities add to 1."],
    ["Prediction","Theoretical probability comes from a model. Relative frequency comes from observed trials. An expected count is a prediction for a given number of trials."],
    ["Wheel","Spin once advances one simulated position. Spin 12 extends the same sequence. Changing the sector labels replays those positions with the new labels."]
  ]
});
