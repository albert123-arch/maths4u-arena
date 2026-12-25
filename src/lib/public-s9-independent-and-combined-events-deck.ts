import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-outcomes";

const bag="s9TokenTree",fork="s9SplitTree",wheel="s9TwinSpins",area="tpArea",table="peTest",runs="peRepeat",coin="boTree";
const types=["Independent","Dependent"],[ind,dep]=types;
section("Does the first choice change the second?",reader,9,[1,3,5,6],
  "Events are independent if knowing the outcome of one leaves the probability of the other unchanged. To test a sampling rule, compare what is available on the second choice after different first outcomes. Assume every available item is equally likely and the items are mixed before each draw.",
  ["Two chances to choose a tile","There are three plain tiles and one star. If a star is drawn and kept, a second star is impossible. If it is returned and mixed in, the next chance of a star is 1/4 again."]);
ask("A fresh roll","A fair six-sided die is rolled twice independently. The first roll shows 6. What is the probability that the second roll is a multiple of 3?",bag,[2,4,0,1,0,1,0],"1/3",
  "Model the two multiples of 3 as type A faces.","The possible successes are 3 and 6. The earlier 6 does not remove a face.","The probability is 2/6 = 1/3.","reduced");
ask("A draw for two prizes","Eight identical tickets have different names. One is drawn for each of two prizes. The first ticket is kept out. If Kai wins the first prize, what is the probability Kai also wins the second?",bag,[1,7,0,0,0,1,0],0,
  "Count Kai’s tickets still in the box.","Only one ticket bears that name. It has already been removed.","There are no favourable tickets left, so the chance is zero.");
ask("Change the prize rule","Eight people each have one ticket. The first winning ticket is returned and all eight are mixed again before the second draw. Classify the two events that Kai wins each draw.",bag,[1,7,0,1,0,1,0],ind,
  "Compare the chance of Kai winning next after either first outcome.","In both cases the second draw has one Kai ticket out of eight.","Knowing the first result leaves the second chance unchanged, so these events are independent.",types);
const sack="A pouch contains 5 amber (A) and 3 blue (B) beads. Two are drawn at random without replacement. ";
ask("First amber",sack+"Find the probability of amber on the first draw.",bag,[5,3,0,0,0,1,0],"5/8",
  "No bead has yet been removed.","The first draw has eight possible beads and five amber ones.","The probability is 5/8.","reduced");
ask("After an amber",sack+"The first bead is amber. Find the probability the second is amber.",bag,[5,3,0,0,0,1,0],"4/7",
  "Remove one amber from both the favourable and total counts.","Four amber and three blue beads remain.","The second chance on this branch is 4/7.","reduced");
ask("After a blue",sack+"The first bead is blue. Find the probability the second is amber.",bag,[5,3,0,0,0,3,0],"5/7",
  "Only a blue bead was removed.","Five amber and two blue beads remain.","The chance is 5/7. Compare this with 4/7 after an amber.","reduced");
ask("Compare the chances",sack+"Classify the events ‘first amber’ and ‘second amber’.",bag,[5,3,0,0,0,1,0],dep,
  "Compare the second amber chances after each possible first colour.","The chance of a second amber is 4/7 after amber but 5/7 after blue.","Knowing the first colour changes the probability. The events are dependent.",types);
ask("Restore the pouch","Five amber and three blue beads are mixed. An amber bead is drawn, returned and mixed in again. Find the probability of blue next.",bag,[5,3,0,1,0,2,0],"3/8",
  "Check how many beads face the second draw.","All eight are present, including the three blue ones.","The probability of blue is 3/8, whatever the first colour.","reduced");
ask("Always lower?",sack+"A learner claims that removing a bead always lowers the chance of amber on the second draw. Which case disproves this?",bag,[5,3,0,0,0,3,0],"Blue first gives 5/7",
  "Find a new chance greater than 5/8.","Removing a blue leaves the number of amber beads unchanged and reduces the total to seven.","5/7 exceeds 5/8. Removing an amber would instead lower the chance.",["Amber first gives 4/7","Blue first gives 5/7","Amber first gives 5/8"]);

const trip="On a randomly chosen school day the chance of rain (A) is 40%. The chance of taking the bus (B) is 75% on wet days and 25% on dry days. ";
section("Trace paths in a tree",reader,10,[10,12,14,16,18],
  "Branches leaving the same point cover all possible next outcomes and add to 1. Multiply the probabilities on one complete path, using the chance appropriate to that branch. To find the chance of several different complete paths, add their products. Count each path only once.",
  ["Compare two representations","A wheel has 3 marked sectors among 5 equally likely ones. An independent fair coin follows. Mark then heads has chance 3/5 × 1/2 = 3/10. A grid of 5 rows and 2 columns counts the same 3 favourable pairs among 10. A tree also works when the second chances change."]);
ask("Complete the first fork",trip+"Find the probability of a dry day as a reduced fraction.",fork,[40,75,25,1,0],"3/5",
  "The two weather outcomes exhaust the possibilities.","Subtract 40% from 100%.","The dry branch has chance 60/100 = 3/5.","reduced");
ask("Complete the wet fork",trip+"Given rain, what is the probability of travelling without the bus?",fork,[40,75,25,2,0],"1/4",
  "Use the two outcomes at the wet fork only.","On a wet day the bus chance is 75%.","The chance of no bus is 25%, or 1/4.","reduced");
ask("Multiply one path",trip+"What is the probability of both rain and a bus journey?",fork,[40,75,25,1,0],"3/10",
  "Use the second chance that belongs to the wet branch.","40% of days are wet. Three quarters of those involve the bus.","2/5 × 3/4 = 6/20 = 3/10.","reduced");
ask("The second bus path",trip+"Find the probability of a dry day with a bus journey.",fork,[40,75,25,3,0],"3/20",
  "Take the dry branch, then the bus branch from it.","The first chance is 3/5. The second is 1/4.","Their product is 3/20.","reduced");
ask("Bus overall",trip+"Find the probability of a bus journey on a randomly chosen day.",fork,[40,75,25,5,0],"9/20",
  "There are two routes to B.","Rain and bus has chance 3/10, while dry and bus has chance 3/20.","These events cannot both happen on the same day. Add 6/20 and 3/20 to obtain 9/20.","reduced");
ask("Which model fits?",trip+"Can you treat rain and taking the bus as independent events?",fork,[40,75,25,5,0],"No, the bus chance depends on the weather",
  "Compare the labels on the two branches leading to B.","75% on wet days and 25% on dry days are unequal.","An independent model with the same chance on each branch would lose this difference.",["Yes, both outcomes can happen","No, the bus chance depends on the weather","Yes, the percentages add to 100"]);
ask("One event only",trip+"Find the probability of exactly one of rain and a bus journey.",fork,[40,75,25,6,0],"1/4",
  "Trace wet without bus and dry with bus.","Their probabilities are 2/5 × 1/4 = 1/10 and 3/5 × 1/4 = 3/20.","Add 2/20 and 3/20 to get 5/20 = 1/4.","reduced");
ask("Neither event",trip+"Find the probability of a dry day without a bus journey.",fork,[40,75,25,4,0],"9/20",
  "Given dry weather the probability of no bus is 3/4.","Follow the path with first probability 3/5 and second probability 3/4.","The resulting probability is 9/20.","reduced");
ask("At least one event",trip+"Find the probability of rain or a bus journey or both.",fork,[40,75,25,7,0],"11/20",
  "Use the complement of neither.","The chance of dry and no bus is 3/5 × 3/4 = 9/20.","Subtract 9/20 from 1 to get 11/20. This includes the wet bus path just once.","reduced");
ask("Check the weights",trip+"A student averages 75% and 25% to obtain 50% for the bus. What is the error?",fork,[40,75,25,5,0],"The weather branches have different weights",
  "Compare a tree with a table of 100 days having these exact proportions.","There would be 30 bus journeys on the 40 wet days and 15 on the 60 dry days.","The weighted result is 45%. A simple mean gives the two weather branches equal weight.",["The weather branches have different weights","The first branches should multiply to 1","No path probabilities can be added"]);

section("Decide which assumptions matter",reader,10,[20,21,24,25,33],
  "For a uniformly chosen member of a group, compare the fraction with property B in the whole group with the fraction having B among those with A. An exact match shows independence in this group. A different fraction shows dependence. This comparison by itself cannot establish a cause.",
  ["Count inside the subgroup","Among 30 records, 12 are marked A, 10 are marked B and 4 have both. The chance of B among A is 4/12 = 1/3, the same as 10/30 overall. The overlap is possible even though the events are independent."]);
function audit(name:string,context:string,counts:number[],chance:string,reason:string,classification:string,argument:string){
  ask(name+" · subgroup",context+" Given A, what is the chance of B? Give a reduced fraction.",table,counts,chance,
    "Use only the members of A as your denominator.",reason,"The required fraction is "+chance+".","reduced");
  ask(name+" · compare",context+" For a single uniform choice, are A and B independent or dependent?",table,counts,classification,
    "Compare the chance of B among A with the overall chance of B.",reason,argument,types);
}
audit("After-school clubs","One pupil is selected at random from 20. Eight attend art (A), twelve play chess (B) and five do both.",[3,5,7,5],"5/8",
  "Among the eight artists there are five chess players.",dep,"5/8 differs from 12/20 = 3/5, so membership of the art group changes the chess proportion.");
audit("Printed cards","Twelve equally likely cards include four with an arrow (A), six with a border (B) and two with both.",[2,2,4,4],"1/2",
  "Two out of the four arrow cards have a border.",ind,"The chance 2/4 equals the overall 6/12. The events are independent even though they overlap.");
audit("Bike racks","One of 24 parked bikes is chosen at random. Nine have a basket (A), eight have a lamp (B) and three have both.",[6,3,5,10],"1/3",
  "Among the nine bikes with baskets, three have a lamp.",ind,"3/9 and 8/24 both reduce to 1/3. For this collection knowing A leaves the chance of B unchanged.");
audit("Plant nursery","One of 18 pots is chosen at random. Six are on a shelf (A), nine have a blue label (B) and four have both properties.",[2,4,5,7],"2/3",
  "Of the six pots on the shelf, four have blue labels.",dep,"4/6 differs from the overall 9/18. This association does not say that the shelf causes the label colour.");
audit("Number tiles","One tile is chosen uniformly from the integers 1 to 12. A means even and B means a multiple of 3.",[4,2,2,4],"1/3",
  "Of the six even numbers, 6 and 12 are multiples of 3.",ind,"2/6 equals the overall 4/12, so the events are independent on this set.");
audit("A shorter set","One tile is chosen uniformly from the integers 1 to 10. A means even and B means a multiple of 3.",[4,1,2,3],"1/5",
  "Only 6 works among the five even numbers.",dep,"1/5 differs from the overall 3/10. The same properties can give a different conclusion on a different sample space.");
ask("One roll, two properties","Roll a fair six-sided die once. Let A mean odd and B mean greater than 4. Find the probability of both events.",table,[2,1,1,2],"1/6",
  "List the odd results and the results above 4.","Odd outcomes are 1, 3, 5. Outcomes above 4 are 5 and 6.","The only common outcome is 5. Its chance is 1/6, equal to 1/2 × 1/3.","reduced");
ask("Audit a claim","A team says two possible events that cannot occur together are independent because they are separate. What actually happens if the first occurs?",table,[3,0,5,2],"The second becomes impossible",
  "Compare the original positive chance of the second event with its chance after learning the first happened.","Mutually exclusive events have no shared outcomes. Knowing the first happened makes the chance of the second zero.","A change from a positive chance to zero means dependence. Separate outcomes need not be independent.",["The second becomes impossible","The second keeps its original positive chance","The two events must be equally likely"]);

const flips="A fair coin is tossed twice independently. ";
const wheels="Wheel 1 has 2 marked sectors out of 5. Wheel 2 has 3 marked sectors out of 4. Sectors on each wheel are equally likely and the spins are independent. ";
section("Coins and unequal spinners",reader,8,[35,38,40,41],
  "Use ordered pairs when the two devices can be distinguished. A tree lists the available paths, while a grid can show how many equally likely elementary pairs each path contains. Simulated frequencies test the model but need not equal the theoretical chances.",
  ["Exactly one mark","For independent wheels with mark chances 1/3 and 1/2, mark then plain has chance 1/6 and plain then mark has chance 2/6. Adding these two paths gives 1/2."]);
ask("List the coin paths",flips+"How many ordered outcomes are possible? In the tree use R for heads and B for tails.",coin,[1,1,2,1,0],4,
  "Branch twice. Keep heads then tails distinct from tails then heads.","The outcomes are HH, HT, TH and TT.","There are four equally likely ordered paths.");
ask("One specified pair",flips+"Find the probability of tails followed by heads.",coin,[1,1,2,3,0],"1/4",
  "In the tree, B means tails and R means heads.","Each of the two required branches has chance 1/2.","The product is 1/2 × 1/2 = 1/4.","reduced");
ask("One head",flips+"Find the probability of exactly one head.",area,[1,1,1,1,6],"1/2",
  "Treat red as heads. Look for the two mixed paths.","HT and TH are different outcomes with probability 1/4 each.","Their total probability is 1/2.","reduced");
ask("A head or two",flips+"Find the probability of at least one head.",runs,[1,1,2,3],"3/4",
  "Use heads as a win in the model. Which path never wins?","TT has chance 1/4.","The other three paths have combined chance 1 − 1/4 = 3/4.","reduced");
ask("After a known head",flips+"The coin gives heads first. What is the probability the next toss is tails?",coin,[1,1,2,2,0],"1/2",
  "Do not multiply by the chance of the already known outcome.","The first toss is known. The two next outcomes are still equally likely.","The probability is 1/2. This differs from the chance of the full HT path before either toss.","reduced");
ask("Two marks",wheels+"Find the probability that both sectors are marked.",area,[2,3,3,1,1],"3/10",
  "Use the two red selections for marked outcomes.","The first chance is 2/5 and the second is 3/4.","Their product is 6/20 = 3/10.","reduced");
ask("Mark only on the first",wheels+"What is the probability of a mark on wheel 1 and a plain sector on wheel 2?",wheel,[2,3,3,1,0],"1/10",
  "One of the four sectors on wheel 2 is plain.","Multiply 2/5 by 1/4.","This path has probability 2/20 = 1/10.","reduced");
ask("Exactly one marked",wheels+"Find the probability of exactly one mark. Compare with 50 simulated pairs.",wheel,[2,3,3,1,0],"11/20",
  "The mixed paths have different weights.","Marked then plain gives 2/5 × 1/4 = 2/20. Plain then marked gives 3/5 × 3/4 = 9/20.","Add 2/20 and 9/20 for 11/20. A short simulation may give a different fraction.","reduced");
ask("Choose a diagram",wheels+"A student draws a tree with four complete paths and assigns 1/4 to each. What would a 5 by 4 grid show?",area,[2,3,3,1,6],"The four paths contain different numbers of pairs",
  "Count marked and plain sector pairs.","The counts for both marked, first only, second only and neither are 6, 2, 9 and 3.","There are 20 equally likely sector pairs. The four path probabilities differ. A correctly labelled tree gives the same results as the grid.",["All four paths have equal areas","The four paths contain different numbers of pairs","A grid cannot show independent outcomes"]);

const pool="A tank holds 4 fish with an amber tag (A) and 6 with a blue tag (B). Two distinct fish are sampled uniformly in order, keeping the first aside. ";
const counters="A bag contains 3 amber (A), 5 blue (B) and 2 coral (C) tokens. Draw two at random without replacement. ";
section("Update a tree after removal",reader,10,[43,46,48,51,53],
  "When the first object stays out, reduce the total by one. Also reduce the count of the selected type by one. The other counts stay unchanged. Multiply along the updated paths, including a branch of probability zero if a type has run out.",
  ["Why the denominator changes","A box holds two red, one blue and three green pens. After removing the blue pen, the next chances are 2/5, 0 and 3/5. Their sum is 1. The original blue-then-green path has probability 1/6 × 3/5 = 1/10."]);
ask("Update a branch",pool+"An amber tag appears first. What is the chance of another amber tag next?",bag,[4,6,0,0,0,1,0],"1/3",
  "Remove an amber fish before counting.","Now 3 of the 9 remaining fish have amber tags.","3/9 reduces to 1/3.","reduced");
ask("Two amber tags",pool+"Find the probability of two amber tags before observing either fish.",bag,[4,6,0,0,0,1,0],"2/15",
  "Multiply the initial chance by the updated chance.","The amber then amber path has weight 4/10 × 3/9.","12/90 reduces to 2/15.","reduced");
ask("Blue followed by amber",pool+"Find the probability of B then A.",bag,[4,6,0,0,0,3,0],"4/15",
  "Taking a blue first leaves all four amber fish available.","The path probability is 6/10 × 4/9.","24/90 = 4/15. Reversing the order gives the same product here.","reduced");
ask("Exactly one of each",pool+"What is the probability of one amber and one blue tag in either order?",bag,[4,6,0,0,2,1,0],"8/15",
  "Use both mixed paths and avoid counting one twice.","Amber then blue gives 4/10 × 6/9. Blue then amber gives 6/10 × 4/9.","The sum is 48/90 = 8/15.","reduced");
ask("Change one rule","A tank has 4 amber-tagged fish and 6 blue-tagged fish. Now return the first fish and mix before the second uniform draw. Find the chance of one of each colour.",bag,[4,6,0,1,2,1,0],"12/25",
  "The second draw again has all ten fish.","The two probabilities are 4/10 × 6/10 and 6/10 × 4/10.","Their sum is 48/100 = 12/25, less than 8/15 without replacement.","reduced");
ask("A third type",counters+"How many ordered colour paths are possible?",bag,[3,5,2,0,0,1,0],9,
  "Check whether any type disappears after one choice.","Each of three first colours leaves all three colours possible.","There are 3 × 3 = 9 paths, with unequal probabilities.");
ask("The last coral token",counters+"Given that C was first, what is the probability that C comes next?",bag,[3,5,2,0,0,9,0],"1/9",
  "Focus on the branch leaving C.","Only one coral token remains among nine.","The conditional probability is 1/9.","reduced");
ask("Both coral",counters+"Find the chance of C followed by C before drawing.",bag,[3,5,2,0,0,9,0],"1/45",
  "Include the chance of getting the first coral token.","The path probability is 2/10 × 1/9.","Two ordered pairs work among 90, giving 1/45.","reduced");
ask("Three matching paths",counters+"Find the probability of two tokens of the same colour.",bag,[3,5,2,0,1,1,0],"14/45",
  "Count AA, BB and CC separately.","The favourable counts are 3 × 2 = 6, 5 × 4 = 20 and 2 × 1 = 2.","The sum is 28 out of 90, giving 14/45.","reduced");
ask("Different colours",counters+"What is the probability of two different colours?",bag,[3,5,2,0,2,1,0],"31/45",
  "Try the complement rather than all six mixed paths.","The matching pairs total 6 + 20 + 2 = 28 out of 90.","The remaining 62 out of 90 give 31/45.","reduced");
ask("Only one amber",counters+"Find the chance of exactly one amber token and explain why B and C can be grouped.",bag,[3,5,2,0,3,1,0],"7/15",
  "There are seven non-amber tokens.","Choose amber then non-amber or non-amber then amber. The counts are 3 × 7 and 7 × 3.","The result 42/90 = 7/15 agrees with adding AB, AC, BA and CA. Their individual colours are irrelevant once amber is distinguished.","reduced");

section("Recover a branch and compare models",reader,8,[54,56,58,60],
  "To recover a missing branch, divide the known path probability by the known non-zero first probability. Challenge a proposed tree by checking branch totals, the sampling rule and whether outcomes have equal weights.",
  ["A branch read backwards","A path has chance 3/20. Its first branch has chance 3/5. The next chance must be (3/20) ÷ (3/5) = 1/4. This describes the branch after the known first outcome."]);
const design="40% of entries in a design contest are posters (A). Exactly 12% of all entries are posters that win a badge (B). Of the other entries, 20% win a badge. ";
ask("Missing badge chance",design+"What percentage of posters win a badge? Enter the number before the percent sign.",fork,[40,50,20,1,0],30,
  "Think of 100 entries. Look at the posters only.","Of 40 posters there would be 12 badge winners.","12/40 = 0.3, so the missing branch is 30%.");
ask("Non-poster winners",design+"Find the probability that a randomly chosen entry is a non-poster badge winner.",fork,[40,30,20,3,0],"3/25",
  "What fraction of entries are not posters?","60% are in the second group and 20% of these win.","0.6 × 0.2 = 0.12 = 3/25.","reduced");
ask("All badge winners",design+"Find the probability that a randomly chosen entry wins any badge.",fork,[40,30,20,5,0],"6/25",
  "Add both winning paths.","Poster winners account for 12% of all entries. Non-poster winners account for 60% × 20% = 12%.","24% win, giving 24/100 = 6/25.","reduced");
ask("Count repeated paths","A fair coin is tossed independently three times. There are eight equally likely paths. How many show exactly two heads? Relate your count to the row 1, 3, 3, 1 in Pascal’s triangle.",coin,[1,1,3,2,0],3,
  "Take R as heads and choose where the one tail goes.","HHT, HTH and THH give two heads. One tail can occupy any of three positions.","The counts for zero, one, two and three heads are 1, 3, 3 and 1. The required count is 3.");
const survey="A wildlife survey uses a model pond with 4 striped (A), 3 silver (B) and 5 spotted (C) fish. Each available fish is equally likely to be caught. ";
ask("Release or retain",survey+"The first fish is striped. Which rule gives a higher chance of another stripe on the next catch?",bag,[4,3,5,0,0,1,0],"Release and mix again",
  "Compare the striped fraction after each rule.","Release gives 4/12. Keeping the first aside gives 3/11.","4/12 = 11/33 is greater than 3/11 = 9/33. Releasing gives the higher chance.",["Keep the first aside","Release and mix again","Both chances are equal"]);
ask("Compare two species",survey+"Keep the first fish aside. Find the probability of catching one silver fish and one spotted fish in two catches, in either order.",bag,[4,3,5,0,0,6,0],"5/22",
  "Identify BC and CB in the nine-path tree.","The two products are 3/12 × 5/11 and 5/12 × 3/11.","The sum is 30/132 = 5/22.","reduced");
ask("Check an independence shortcut",survey+"A student uses ~1-(8/12)^2~ for the chance of at least one stripe when two fish are kept aside after capture. Find the correct probability.",bag,[4,3,5,0,4,1,0],"19/33",
  "The chance of a second non-striped fish changes after a first non-striped catch.","The chance of no stripes is 8/12 × 7/11 = 14/33. The proposed square assumes replacement.","The correct complement is 1 − 14/33 = 19/33.","reduced");

section("Exit check",reader,5,[61,62,63],
  "Give an exact probability, describe the sampling rule and check whether the second chances have changed.");
ask("Exit · Independent pair","Two independent fair wheels have 1 marked sector out of 3 and 3 marked sectors out of 5 respectively. Find the probability of exactly one marked sector.",wheel,[1,2,3,2,0],"8/15",
  "Allow either wheel to supply the mark.","Marked then plain gives 1/3 × 2/5. Plain then marked gives 2/3 × 3/5.","The total is (2 + 6)/15 = 8/15.","reduced");
ask("Exit · No replacement","A box has 2 amber cards and 5 blue cards. Two are drawn uniformly without replacement. Find the chance that both are blue.",bag,[2,5,0,0,0,4,0],"10/21",
  "Update both counts after a first blue.","The chance is 5/7 × 4/6.","20/42 reduces to 10/21.","reduced");
ask("Exit · Same label twice","Both first outcomes A and no A have positive probability. In a two-stage tree the chance of B is 35% after A and 35% after no A. Classify A and B.",fork,[60,35,35,5,0],ind,
  "Compare B’s chance under the two conditions.","Regardless of A, the chance of B remains 35%. The weighted total is also 35%.","The events are independent even if A and B have different individual probabilities.",types);
export const combined9Deck=assemble(lowerLessons[213],groups,cards,{model:bag,seed:[5,3,0,1,0,1,0]},{
  hook:"A bead leaves a bag. How can that single choice make the next amber bead more likely, less likely or just as likely?",
  objective:"Distinguish independent and dependent events and calculate combined probabilities using paths, grids and counts.",
  success:"I can choose the right second chance, multiply along paths, add alternatives without overlap and critique a proposed model.",
  codes:"9Sp.02 · 9Sp.03 · TWM.07",
  homework:"Choose a bag with three colours and at least two tokens of each. Find the probability of a matching pair under both sampling rules. Compare a labelled tree with counting ordered pairs. Give a partner one incorrect tree and explain which check exposes the mistake.",
  examples,notes:[
    ["Independent","Knowing the first result leaves the chance of the second unchanged."],
    ["Branch","All probabilities leaving the same node add to 1."],
    ["Path","Multiply successive branch probabilities, updating each count when needed."],
    ["Alternatives","Add probabilities of different complete paths that meet the condition."],
    ["Check","Compare representations and test the assumptions, especially replacement and equal likelihood."]
  ]
});
