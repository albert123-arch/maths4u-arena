import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {EventsModel} from "./public-events-tools";

const {groups,cards,examples,section,ask}=lessonCards<EventsModel>();
const venn="peVenn",branch="peTree",test="peTest",run="peRepeat";
const sets="prob-two-set-venn",trees="prob-trees-with-replacement";

section("Can both happen?",sets,7,[1,2,5],"Test for a shared outcome. For mutually exclusive events, add their probabilities to find the probability of either.",
  ["Split a single draw","Of 16 counters, 3 are brass, 5 are glass and 8 are wood. Each has just one material. For one random draw, brass or glass has probability 3/16 + 5/16 = 1/2."]);
ask("Two descriptions","Select every pair of events that cannot happen together. In each example there is just one result.",venn,[1,0,1,4,1],"A single roll is a 1 or a 4|A ticket is an even number or an odd number",
  "Try to give one example that fits both descriptions.","One roll cannot give both 1 and 4. An integer cannot be even and odd.","A 2 is both even and below 5. A red card can be a queen.",
  ["A single roll is a 1 or a 4","A ticket is an even number or an odd number","A die score is even or below 5","A playing card is red or a queen"]);
ask("One registration","At a workshop each of 30 people registered for exactly one activity. Eight chose clay and six chose weaving. One name is drawn at random. Find the probability of clay or weaving.",venn,[8,0,6,16,1],"7/15",
  "Could one name belong to both lists?","The lists are disjoint, so 8 + 6 = 14 people qualify.","14/30 = 7/15.");
ask("Recover one share","One tile is drawn. The chance of a triangle or a square is 13/20. Each tile has one shape and the chance of a triangle is 2/5. Find the chance of a square.",venn,[8,0,5,7,5],"1/4",
  "Express both probabilities in twentieths.","The two shapes cannot occur together, so the two chances add to 13/20.","Subtract 8/20 to get 5/20 = 1/4.");
ask("Unpainted sectors","A spinner lands on gold with probability 0.28 and on blue with probability 0.37. No sector has two colours. All remaining sectors are white. Find the probability of white.",venn,[28,0,37,35,4],"7/20",
  "Start with the chance of any painted sector.","Gold or blue has probability 0.28 + 0.37 = 0.65.","White has probability 1 − 0.65 = 0.35 = 7/20.");
ask("Two gates","A ball leaves through just one exit. It takes the north gate with probability 1/8 or the west gate with probability 1/4. Enter the probability of either of these gates and then the probability of all other gates combined.",venn,[1,0,2,5,1],"3/8,5/8",
  "Build a whole from eighths.","North or west accounts for 1 + 2 = 3 eighths.","The two required probabilities are 3/8 and 1 − 3/8 = 5/8.","ordered");
ask("Separated ranges","Choose an integer at random from 1 to 15 inclusive. What is the probability that it is less than 4 or greater than 10?",venn,[3,0,5,7,1],"8/15",
  "Neither boundary value qualifies.","There are three low values, 1 to 3, and five high values, 11 to 15.","No value occurs in both ranges. The probability is (3 + 5)/15 = 8/15.");

section("When lists overlap",sets,8,[7,9,11],"Put the common count into the overlap first. Distinguish an inclusive or from exactly one.",
  ["Music or art","Of 25 people, 14 like music, 9 like art and 5 like both. The regions are 9 music only, 5 both, 4 art only and 7 neither. Inclusive or counts 18. Exactly one counts 13."]);
ask("Stargazing club","Of 40 visitors, 12 used only a telescope, 7 used both instruments and 9 used only binoculars. One visitor is chosen at random. Give the probabilities of using at least one instrument and of using neither, in that order.",venn,[12,7,9,12,1],"7/10,3/10",
  "All three named regions qualify for at least one.","There are 12 + 7 + 9 = 28 users and 40 − 28 = 12 others.","28/40 = 7/10 and 12/40 = 3/10.","ordered");
ask("Two sports","Among 32 players, 15 play tennis, 13 play squash and 6 play both. Find the chance that a randomly selected player plays exactly one of the two sports.",venn,[9,6,7,10,3],"1/2",
  "Remove the shared people from each list.","There are 15 − 6 = 9 tennis-only and 13 − 6 = 7 squash-only players.","16/32 = 1/2.");
ask("Repair logs","Out of 48 sensors, 11 had a loose cable, 12 had a low battery and 5 had both problems. Find the probability that a sensor picked at random had a loose cable or a low battery or both.",venn,[6,5,7,30,1],"3/8",
  "Adding both group totals counts each double fault twice.","Remove one copy of the overlap. There are 11 + 12 − 5 = 18 affected sensors.","18/48 = 3/8.");
ask("Read a missing region","The probabilities of joining club A, joining club B and joining at least one are 1/2, 5/12 and 3/4 respectively. Find the probability of joining both.",venn,[4,2,3,3,2],"1/6",
  "How much too large is the sum of the two group probabilities?","Use twelfths. The individual shares add to 6/12 + 5/12 = 11/12.","The excess over 9/12 is 2/12 = 1/6, the overlap.");
ask("A symbol and a stripe","A box holds 24 badges. Ten have a star, 12 have a stripe and 4 have both. One is selected at random. Enter the chance of a star, then the chance of a star or a stripe, including both.",venn,[6,4,8,6,5],"5/12,3/4",
  "For a star include both star regions.","The star group has 10 badges. The union has 10 + 12 − 4 = 18.","The required probabilities are 10/24 = 5/12 and 18/24 = 3/4.","ordered");
ask("Audit a club list","In a class of 20, 12 pupils joined choir and 9 joined chess. Everybody joined at least one. Why does adding the membership counts give 21?",venn,[11,1,8,0,2],"One pupil in both groups was counted twice",
  "Every pupil appears once or twice in the sum.","The union has 20 pupils and the lists contain 21 entries.","The excess of one is one pupil who joined both.",
  ["One pupil in both groups was counted twice","One pupil joined neither group","The events must be mutually exclusive","It is impossible to have 21 memberships"]);

section("One path through a tree",trees,8,[13,15,18],"Multiply along a path. For independent trials the second set of branch probabilities is the same after either first result.",
  ["First a hit, then a miss","Two independent throws hit with probabilities 3/5 and 1/4. The second misses with probability 3/4 after either first result. Hit then miss is one path with probability 3/5 × 3/4 = 9/20."]);
ask("Two bags","One counter is chosen at random from each of two separate bags, independently. Bag 1 has 3 red and 2 blue counters. Bag 2 has 1 red and 3 blue counters. Find the chance of two reds.",branch,[3,2,1,3,1],"3/20",
  "Follow R then R.","The first red branch has probability 3/5. The second red branch has probability 1/4 regardless of the first colour.","The whole path has probability 3/5 × 1/4 = 3/20.");
ask("Fill in a fork","Two independent shots hit with probabilities 0.8 and 0.7 respectively. Enter the probability of a second-shot miss after a first hit, then the probability of a second-shot miss after a first miss.",branch,[4,1,7,3,4],"3/10,3/10",
  "The two branches out of each fork add to 1.","A second miss has chance 1 − 0.7 = 0.3.","Independence makes both missing labels 0.3.","ordered");
ask("Return the bead","A bag contains 5 red beads and 7 blue beads. One is drawn at random, returned and mixed in before another random draw. Find the probability of blue followed by red.",branch,[5,7,5,7,3],"35/144",
  "After replacement the bag again contains twelve beads.","The chance of blue is 7/12. The next draw still has 5 reds out of 12.","Multiply 7/12 by 5/12 to get 35/144.");
ask("Consecutive warm days","A model gives probabilities of a warm day of 0.6 on Friday and 0.4 on Saturday. Assume the two events are independent. Find the probability that neither day is warm.",branch,[3,2,2,3,4],"6/25",
  "Find the chance of each day being cool, meaning not warm.","The two complementary chances are 0.4 on Friday and 0.6 on Saturday.","0.4 × 0.6 = 0.24 = 6/25.");
ask("Why the tree changes","A jar contains three red and two blue beads. One is drawn and kept out before the second draw. Which statement explains why using identical second forks would be wrong?",branch,[3,2,3,2,1],"The colour kept out changes the composition for the second draw",
  "The lab shows independent draws. Compare its second forks with the two possible jars after removal.","If a red is kept out, two reds remain out of four. If a blue is kept out, three reds remain out of four.","The second red branches would need 2/4 and 3/4. This tree with repeated probabilities models replacement.",
  ["The colour kept out changes the composition for the second draw","A tree can never show two colours","Both draws are random so their probabilities must match","The second draw is guaranteed to be blue"]);
ask("Find the missing branch","Two sensors operate independently. The first works with probability 3/4. Both work with probability 9/20. What is the probability that the second works?",branch,[3,1,3,2,1],"3/5",
  "Write the whole path as a product with one unknown factor.","If the second works with probability p, then (3/4)p = 9/20.","Divide by 3/4 to give p = 9/20 × 4/3 = 3/5.");

section("More than one path",trees,9,[19,20,23],"List every successful path. Add the products because two different complete paths cannot describe the same trial.",
  ["Exactly one signal","Two independent signals arrive with probabilities 1/3 and 3/5. First only has probability 1/3 × 2/5 = 2/15. Second only has probability 2/3 × 3/5 = 6/15. Their sum is 8/15."]);
ask("Different colours","Two bags contain only red and blue tokens. The probabilities of red are 2/3 from the first and 1/4 from the second. For independent random draws, one from each bag, find the probability of different colours.",branch,[2,1,1,3,5],"7/12",
  "The two possible orders have different probabilities.","Red then blue has probability 2/3 × 3/4 = 6/12. Blue then red has probability 1/3 × 1/4 = 1/12.","These paths are mutually exclusive. Add to get 7/12.");
ask("Matching counters","A bag holds 4 red and 1 blue counter. Draw, replace, mix and draw again at random. Find the probability that both counters are the same colour.",branch,[4,1,4,1,6],"17/25",
  "A match could be red or blue.","Two reds have probability 4/5 × 4/5 = 16/25. Two blues have probability 1/5 × 1/5 = 1/25.","Adding the two matching paths gives 17/25.");
ask("Backup connection","Two links connect independently with probabilities 0.8 and 0.65. A call succeeds if at least one connects. Find the probability of a successful call.",branch,[4,1,13,7,7],"93/100",
  "There is just one unsuccessful path.","The probability both fail is 0.2 × 0.35 = 0.07.","The chance of at least one connection is 1 − 0.07 = 0.93.");
ask("Two possible orders","A model plane lands safely with probability 3/5 on each of two independent flights. Select all paths giving exactly one safe landing.",branch,[3,2,3,2,5],"Safe then unsafe|Unsafe then safe",
  "Check whether each path has exactly one safe outcome.","Safe then unsafe and unsafe then safe each qualify.","Two safe landings or two unsafe landings do not qualify.",
  ["Safe then unsafe","Safe then safe","Unsafe then safe","Unsafe then unsafe"]);
ask("Precisely one or at least one","A red light comes on with probability 1/2 and a green light independently comes on with probability 2/5. Give the probability of exactly one light, then of at least one light.",branch,[1,1,2,3,5],"1/2,7/10",
  "Which path belongs only to the second event?","The two single-light paths give 1/2 × 3/5 + 1/2 × 2/5 = 5/10.","Include both lights for at least one. Add 1/2 × 2/5 = 2/10, giving 7/10.","ordered");
ask("Two rehearsals","A duo finishes a piece without an error with probabilities 2/5 and 3/4 on two independent attempts. What is the chance that both attempts have the same result, either both error-free or both with errors?",branch,[2,3,3,1,6],"9/20",
  "The success probabilities differ. Make both failure branches explicit.","The two successes contribute 2/5 × 3/4 = 6/20 and the two failures contribute 3/5 × 1/4 = 3/20.","The matching results have probability 9/20.");

section("Test for independence",sets,10,[25,27,30],"For a random choice from a finite set, compare the probability of both events with the product of their probabilities. Equality means independence.",
  ["A quick numerical check","Four of 12 tiles are gold, 6 are circular and 2 are both. The product 4/12 × 6/12 equals 2/12. The events overlap and are independent. A shared outcome does not settle independence by itself."]);
ask("A balanced table","In a collection of 20 photographs, 6 show only a river, 4 show both a river and a bridge, 4 show only a bridge and 6 show neither. One photograph is chosen at random. Classify the two events.",test,[6,4,4,6],"Independent and overlapping",
  "Compare the probability of both with the product of the two marginal probabilities.","The river share is 10/20 and the bridge share is 8/20. Their product is 1/5.","Both occur in 4/20 = 1/5 of the collection. The counts give independence and a non-empty overlap.",
  ["Independent and overlapping","Mutually exclusive","Overlapping and dependent"]);
ask("An excess of pairs","A random page comes from a 30-page notebook. There are 12 pages with a graph and 15 with a table, including 8 with both. Give the actual probability of both and then the probability of both that independence would predict.",test,[4,8,7,11],"4/15,1/5",
  "Use the shared count for the first answer.","The actual probability is 8/30 = 4/15.","The product is 12/30 × 15/30 = 1/5. The two values differ, so these events are dependent.","ordered");
ask("Two non-zero chances","Two mutually exclusive events have probabilities 0.3 and 0.4. Which statements are correct? Select all that apply.",test,[3,0,4,3],"Their union has probability 0.7|They are dependent",
  "A zero overlap and the product of the two probabilities tell different stories here.","Both cannot occur, so the union has probability 0.3 + 0.4 = 0.7.","The product 0.12 differs from the actual overlap probability 0. These events are dependent.",
  ["Their union has probability 0.7","Both happen with probability 0.12","They are dependent","At least one must happen"]);
ask("Design independent labels","Of 60 parcels, 24 carry a green label and 15 carry a circle. One parcel is chosen uniformly. How many parcels must carry both marks for the events to be independent?",test,[18,6,9,27],6,
  "Find the required joint probability before finding the count.","If independent, the chance of both is 24/60 × 15/60 = 1/10.","One tenth of 60 is 6 parcels.");
ask("Reverse a union","For independent events A and B, P(A) = 1/3 and the chance of at least one is 5/6. Find P(B).",test,[1,3,6,2],"3/4",
  "Express the chance of neither as a product.","Neither has probability 1/6. The chance of no A is 2/3, so the chance of no B is (1/6) ÷ (2/3) = 1/4.","P(B) = 1 − 1/4 = 3/4.");
ask("Same chances, different rules","In two games, A and B each have probability 2/5. In game I they are mutually exclusive. In game II they are independent. Give the probability of at least one in game I and then in game II.",test,[6,4,6,9],"4/5,16/25",
  "Only the second game has a positive overlap.","Game I gives 2/5 + 2/5 = 4/5.","Game II has probability 3/5 × 3/5 = 9/25 of neither, leaving 16/25 for at least one.","ordered");

section("Extend the experiment",trees,10,[31,33,35],"For independent trials with a constant success probability, multiply along longer paths. Count all possible positions for a single success.",
  ["One target in three turns","Each independent turn has a 1/4 chance of hitting a target. Hit, miss, miss has probability 1/4 × 3/4 × 3/4 = 9/64. The hit can occupy three positions, so exactly one hit has probability 27/64."]);
ask("Three stamps","A machine prints a star with probability 2/3 on each independent stamp. Find the probability of three stars on three stamps.",run,[2,1,3,1],"8/27",
  "Follow the star branch three times.","Multiply 2/3 by itself three times.","~(2/3)^3=8/27~.");
ask("A streak of misses","On each of four independent attempts a player wins with probability 1/4. What is the probability of no wins?",run,[1,3,4,2],"81/256",
  "Choose the loss branch every time.","One loss has probability 3/4.","Four losses have probability ~(3/4)^4=81/256~.");
ask("First prize somewhere","In three independent games, each with a 1/5 chance of a prize, find the probability of winning at least one prize.",run,[1,4,3,3],"61/125",
  "There are many ways to win at least once but only one sequence with no prize.","No prizes has probability ~(4/5)^3=64/125~.","Subtract from 1 to obtain 61/125.");
ask("One silver sector","A spinner has one silver and two black equal sectors. Four independent fair spins are made. Find the probability of landing on silver exactly once.",run,[1,2,4,4],"32/81",
  "Start with silver first, followed by three black results.","This order has probability ~\\frac13(\\frac23)^3=8/81~.","The silver result has four possible positions. Add four equal contributions to get 32/81.");
ask("Minimum number of plays","Each independent play wins with probability 1/2. Find the smallest number of plays giving a probability greater than 0.9 of at least one win.",run,[1,1,3,3],4,
  "Try consecutive numbers of plays and compare the probability of no wins with 0.1.","At three plays the chance of a win somewhere is 1 − 1/8 = 0.875. Fewer plays give an even smaller chance.","At four plays it is 1 − 1/16 = 0.9375. The minimum is four.");

section("Exit check",sets,8,[36,37,38],"Choose the correct diagram, justify the operation and check the size of the result.");
ask("Exit · a double count","Among 50 bags, 21 have wheels and 18 have straps, including 7 with both. One is picked at random. Find the probability it has neither.",venn,[14,7,11,18,4],"9/25",
  "Count bags with at least one feature first.","The union contains 21 + 18 − 7 = 32 bags.","The 18 remaining bags give 18/50 = 9/25.");
ask("Exit · two doors","The first door opens with probability 3/4 and the second opens independently with probability 1/3. Find the probability that exactly one opens.",branch,[3,1,1,2,5],"7/12",
  "Separate the cases by which door opens.","The first alone gives 3/4 × 2/3 = 6/12. The second alone gives 1/4 × 1/3 = 1/12.","The two paths are disjoint, giving 7/12.");
ask("Exit · overlap or independence","One card is chosen uniformly from 24 cards. Twelve carry A, eight carry B and three carry both. Choose the correct description.",test,[9,3,5,7],"Overlapping and dependent",
  "Calculate the overlap count predicted by independence.","The product 12/24 × 8/24 = 1/6 would require four cards with both.","The actual three cards give a non-zero overlap but the wrong count for independence.",
  ["Mutually exclusive","Overlapping and independent","Overlapping and dependent"]);

export const eventsDeck=assemble(course[45],groups,cards,{model:test,seed:[1,1,1,1]},{
  hook:"Can two events happen together and still have no effect on each other? Compare the four regions when each contains one person.",
  objective:"Use Venn diagrams and probability trees to calculate combined probabilities and distinguish independence from mutual exclusion.",
  success:"I can explain when to multiply, when to add and how to avoid counting an overlap twice.",
  codes:"C8.3 / E8.3",
  homework:"Draw a two-way table for 36 equally likely cards. Give 12 a sun and 18 a moon. Choose the overlap to make the events independent. Move one moon to break independence without changing either total. Explain the change using probabilities.",
  examples,
  notes:[
    ["Mutually exclusive","The two events cannot happen together. For two disjoint events the chance of either is the sum of their chances."],
    ["Inclusive or","Include the shared region once. Add the two probabilities and subtract the probability of both. Exactly one leaves the shared region out entirely."],
    ["Independent","Knowing that one event has happened does not change the chance of the other. The probability of both equals the product of the two probabilities."],
    ["Trees","Branches leaving a fork sum to 1. Multiply the labelled probabilities along each path. Add different complete paths. With replacement and fresh mixing, the next random draw has the same chances."],
    ["Longer paths","For n independent trials with the same success probability p, no successes has probability ~(1-p)^n~. At least one has probability ~1-(1-p)^n~. Exactly one success can occupy any of the n positions."]
  ]
});
