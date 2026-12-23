import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const trees="prob-trees-with-replacement",venn="prob-two-set-venn",estimate="prob-relative-frequency",grid="prob-sample-spaces";
const depleted="prob-trees-without-replacement",reverse="prob-conditional-trees",sets="sets-notation";

section("Audit a tree",trees,7,[1,3,5],"Label a complete path and check each fork before calculating. A path label can stand for many equally likely individual outcomes.",
  ["What does one leaf mean?","A two-colour wheel gives red with probability ~2/7~. Two independent spins give four colour paths, but RR has chance only ~4/49~."]);
const wheel="A fair wheel has 3 red and 5 blue equal sectors. Its spins are independent. ";
ask("First fork",wheel+"Give the red and blue probabilities, in order.",
  "boTree",[3,5,1,1,1],["3/8","5/8"],"Compare each count with all eight sectors.",
  "Three sectors give red and five give blue.","Their chances are ~3/8~ and ~5/8~. The sum is 1.","ordered");
ask("Count pairs within a path",wheel+"For two spins, give the number of ordered sector pairs and the number giving blue followed by red.",
  "boTree",[3,5,2,3,0],[64,15],"Count physical sectors, even when they share a colour.",
  "Each first sector can be followed by any of eight sectors. This gives ~8^2=64~ pairs.","BR uses ~5\\times3=15~ of them.","ordered");
ask("The four leaves",wheel+"Which statement is true after two spins?",
  "tpRepeat",[3,5,0],"RB and BR have equal weights","Compare the two products made from the same factors.",
  "RB uses ~3(5)~ and BR uses ~5(3)~ pairs. Both have probability ~15/64~.","RR has 9 pairs and BB has 25. The four leaves are not equally likely.",["All leaves have weight 1/4","RB and BR have equal weights","RR is more likely than BB"]);
ask("At least one blue on two spins",wheel+"Find the probability of one or more blue results in two spins.",
  "tpRepeat",[3,5,1],"55/64","Find the one path outside the event.",
  "RR has probability ~9/64~.","Subtract it from 1 to obtain ~55/64~.");
ask("Exactly one red on three spins",wheel+"Find the probability of one red in three spins with the other two blue.",
  "boTree",[3,5,3,4,1],"225/512","Place the red in each of three positions.",
  "Each of RBB, BRB and BBR has probability ~3(5)(5)/8^3=75/512~.","The paths are disjoint, so their total is ~225/512~.");

section("Which fork changes?",trees,7,[6,7,9],"A rectangle represents a product. Equal row heights across columns model a second chance that stays the same. If the first item is kept, inspect the second fork again.",
  ["With and without return","Drawing twice from 3 red and 2 blue, the second red chance after red is ~3/5~ with replacement but ~2/4~ without it."]);
ask("Add disjoint rectangles","Two independent red-blue indicators have red probabilities ~2/3~ and ~1/4~. Find the area fraction representing matching colours.",
  "tpArea",[2,1,1,3,9],"5/12","Combine RR with BB.",
  "The RR rectangle is ~2/12~ and the BB rectangle is ~3/12~.","They cover ~5/12~ together.");
ask("A missing counter","A tray has 8 red and 4 blue counters. A blue is removed. What is the chance that the next random counter is blue?",
  "cpDraw",[8,4,8,2],"3/11","Check the new blue count and total.",
  "There are now 3 blue counters and still 8 red.","The chance is ~3/11~.");
const sensors="Two independent sensors light up with probabilities 0.9 and 0.7. Let R mean light and B mean dark. ";
ask("At least one signal",sensors+"Give the probability of at least one light as a decimal.",
  "tpArea",[9,1,7,3,8],.97,"Use both dark as the complement.",
  "Both stay dark with probability ~0.1(0.3)=0.03~.","The chance of at least one light is ~1-0.03=0.97~.");
ask("Exactly one signal",sensors+"Find the probability of just one light.",
  "tpArea",[9,1,7,3,6],.34,"Use both possible orders.",
  "Only the first lights with probability 0.27. Only the second lights with probability 0.07.","These two cases give ~0.27+0.07=0.34~.");
ask("Find the missing probability","Two independent lamps are tested. The first lights with probability 0.6. The probability both light is 0.42. Find the chance the second lights.",
  "tpArea",[3,2,1,1,1],.7,"Adjust the second fork until the RR area is 0.42.",
  "Let the second chance be p. Independence gives ~0.6p=0.42~.","Division gives ~p=0.7~. Seven red and three blue units model this split.");

section("From survey to prediction",estimate,6,[11,12,13],"Distinguish a count in a survey from a forecast for a new sample. A conditional question uses only part of a table.",
  ["Expected frequency","If 16 in 80 trials are hits, use ~16/80=0.2~ as a probability estimate. In another 150 similar trials expect about 30 hits."]);
const gallery="Of 72 visitors, 45 saw the audio exhibit (A), 36 saw the light exhibit (B) and 9 saw neither. ";
ask("Recover the shared visitors",gallery+"How many saw both exhibits?",
  "vpSurvey",[72,45,36,9,2,0],18,"Set the outside region to 9 by varying the overlap.",
  "The union has ~72-9=63~ visitors.","The double count is ~45+36-63=18~.");
ask("A light exhibit visitor",gallery+"A visitor is chosen at random from those who saw the light exhibit. What is the probability they also saw the audio exhibit?",
  "vpPick",[27,18,18,9,3,2],"1/2","Use the light exhibit total.",
  "Of the 36 who saw the light exhibit, 18 saw both.","The probability is ~18/36=1/2~.");
ask("Forecast an outcome","An installation triggered 27 times in 90 trials. Under similar conditions give the estimated probability of no trigger, then the expected number of trials with no trigger in 250 more trials.",
  "chTally",[27,63],["7/10",175],"Count the misses before scaling.",
  "There were ~90-27=63~ misses, giving ~63/90=7/10~.","The expected count is ~250(7/10)=175~. Actual results can vary.","ordered");
ask("Which shift?","A gallery recorded morning visits with 18 ticket scans and 12 paper entries. In the afternoon there were 32 scans and 8 paper entries. Given a random scanned entry, find the probability it was in the morning. A means morning and Y means scanned.",
  "cpTable",[18,12,32,8,1,3],"9/25","Use both entries in column Y.",
  "There were ~18+32=50~ scans, including 18 morning scans.","The morning share is ~18/50=9/25~.");

section("Roll again",grid,6,[15,16,17],"When a die is rolled again the first result remains possible. An ordered grid distinguishes the two rolls even when you add their scores.",
  ["Keep the order","On two fair six-sided dice, a sum of 4 comes from (1,3), (2,2) and (3,1). The chance is ~3/36=1/12~."]);
const dice="Roll a fair die numbered 1 to 6 twice independently. ";
ask("Tree with two labels",dice+"Use R for a multiple of 3 and B for any other score. Find the chance of one multiple of 3 in the two rolls.",
  "tpRepeat",[2,4,6],"4/9","There are two multiples of 3. Include RB and BR.",
  "Each order gives ~2/6\\times4/6=8/36~.","The total is ~16/36=4/9~.");
ask("Use the grid to count a sum",dice+"Give the number of ordered outcomes totalling 9 and then the probability of that total.",
  "psGrid",[6,6,1,9],[4,"1/9"],"The first score must be at least 3.",
  "The pairs are (3,6), (4,5), (5,4) and (6,3).","They give 4 outcomes out of 36, or ~1/9~.","ordered");
ask("A strict inequality",dice+"What is the probability that the first score exceeds the second?",
  "psEvent",[6,6,5,1],"5/12","Discard the diagonal before using symmetry.",
  "The 6 doubles leave 30 unequal pairs. Reversing a pair exchanges the two possible inequalities.","Exactly 15 of the 36 pairs have the first score larger. This gives ~5/12~.");

section("Take a token away",depleted,7,[18,20,22,24],"A second draw without replacement has one fewer available item. Compare probabilities for a particular order, an unordered event and a complement.",
  ["An impossible repeat","If a bag contains a single blue, removing it makes the next blue branch zero. The two-blue path should also have probability zero."]);
const tiles="There are 6 red and 4 blue tiles in a bag. Draw two tiles at random without replacement. ";
ask("The next split",tiles+"After a red, give the red and blue chances on the next draw.",
  "cpDraw",[6,4,1,1],["5/9","4/9"],"One red has gone.",
  "There are five reds and four blues remaining.","The two chances are ~5/9~ and ~4/9~, using all nine remaining tiles.","ordered");
ask("A specified sequence",tiles+"Find the chance of a blue followed by a red.",
  "cpDraw",[6,4,4,0],"4/15","All six reds are still present after blue.",
  "The required path has probability ~4/10\\times6/9~.","This simplifies to ~24/90=4/15~.");
ask("Exactly one blue tile",tiles+"Use both orders to find the chance of exactly one blue.",
  "cpDraw",[6,4,6,0],"8/15","Place the blue first or second.",
  "Each order has weight ~24/90~.","Add the weights for ~48/90=8/15~.");
ask("An upper limit",tiles+"What is the chance of at most one red?",
  "cpDraw",[6,4,1,0],"2/3","Exclude RR.",
  "Two reds have probability ~6/10\\times5/9=1/3~.","Subtract from 1 for ~2/3~.");
ask("Match by either route",tiles+"Find the probability of a colour match.",
  "cpDraw",[6,4,9,0],"7/15","Use the two diagonal outcomes.",
  "RR gives ~30/90~ and BB gives ~12/90~.","Their sum is ~42/90=7/15~. This complements exactly one blue.");
ask("Add a third draw",tiles+"Now take one more without replacement. What is the probability of three blues from the start?",
  "prTriple",[6,4,8],"1/30","Continue from the BB leaf with two blues left among eight tiles.",
  "The first two blue draws give ~4/10\\times3/9=2/15~.","Multiply by ~2/8~ for the third, giving ~1/30~.");
ask("Return the tile instead","A bag contains 6 red and 4 blue tiles. Compare the probability of two blues with replacement and mixing, then without replacement. Give both probabilities in order.",
  "tpRepeat",[6,4,8],["4/25","2/15"],"Only the second factor changes.",
  "With replacement the probability is ~4/10\\times4/10=4/25~.","Without replacement it is ~4/10\\times3/9=2/15~. Returning the first blue increases the chance of another.","ordered");

section("Make an ordered selection",depleted,5,[25,27],"For a sequence of three, draw a third fork just from each leaf that matters. Check what remains before multiplying.",
  ["Count successive choices","From 4 red and 3 blue items there are ~7(6)(5)~ ordered triples of different items. RRB uses ~4(3)(3)~ of them."]);
const flags="A box has 5 red and 4 blue flags. Select three at random without replacement. ";
ask("A specified triple",flags+"Find the probability of red, blue, red in that order.",
  "prTriple",[5,4,3],"10/63","Extend the RB path. Four red flags remain among seven.",
  "The three factors are ~5/9~, ~4/8~ and ~4/7~.","Their product is ~80/504=10/63~.");
ask("Two reds among three",flags+"Find the chance of exactly two red flags.",
  "prTriple",[5,4,2],"10/21","Place the one blue flag in each possible position.",
  "Each of RRB, RBR and BRR has numerator ~5(4)(4)=80~ and denominator ~9(8)(7)=504~.","Together their probability is ~240/504=10/21~.");
ask("No red for two draws",flags+"Given that the first two flags are blue, find the chance that the third is red.",
  "prTriple",[5,4,7],"5/7","Begin after the two known removals.",
  "All five reds and two of the blues remain.","The fraction of remaining flags that are red is ~5/7~.");

section("Return from a known result",reverse,6,[28,30,31],"If a final outcome is known, trace every way to obtain it. Compare the part that follows the requested route with their total.",
  ["Two ways to finish","A tree has green-ending paths of weights 0.20 and 0.15. Given a green finish, the first route has chance ~0.20/0.35=4/7~."]);
const pump="A pump uses mode R for ~2/3~ of cycles and mode B otherwise. The chance of a full tank is ~3/4~ on R and ~2/5~ on B. In the second fork R means full and B means short. Choose a cycle at random. ";
ask("Full in mode B",pump+"Find the joint probability that the mode is B and the tank is full.",
  "cpRoutes",[2,1,3,1,2,3,4,0],"2/15","Reach B first.",
  "The first B branch has probability ~1/3~.","Multiply by ~2/5~ for ~2/15~.");
ask("Any full tank",pump+"Find the chance of a full tank.",
  "cpRoutes",[2,1,3,1,2,3,5,0],"19/30","Combine RR and BR.",
  "The full paths have probabilities ~2/3\\times3/4=1/2~ and ~1/3\\times2/5=2/15~.","Together they give ~15/30+4/30=19/30~.");
ask("A full tank is observed",pump+"Given a full tank, find the probability that mode B was used.",
  "cpRoutes",[2,1,3,1,2,3,4,3],"4/19","Compare the contribution from mode B with the full-tank probability.",
  "The B and full path has weight ~4/30~ out of ~19/30~ for all full results.","The conditional chance is ~4/19~.");
ask("A short tank is observed",pump+"Given a short tank, find the probability that mode R was used.",
  "cpRoutes",[2,1,3,1,2,3,2,4],"5/11","There are two possible short paths.",
  "Mode R gives ~2/3\\times1/4=5/30~ and B gives ~1/3\\times3/5=6/30~.","The share from mode R is ~5/(5+6)=5/11~.");

section("Move between diagrams",venn,6,[32,34,36],"Use a Venn diagram for memberships, then a tree when two objects are selected. A membership count can supply the first branch of the tree.",
  ["Turn a survey into a bag","If 7 of 12 cards are signed, use 7 signed and 5 unsigned. Drawing two signed cards without replacement has chance ~7/12\\times6/11~."]);
const maps="A display has 30 maps. Of these, 16 show rivers (A), 15 show roads (B) and 4 show neither. ";
ask("Place the middle number",maps+"Give the number showing both, followed by the number showing roads only.",
  "vpSurvey",[30,16,15,1,2,0],[5,10],"Work from the 26 maps showing at least one feature.",
  "The sum of group sizes is 31. Subtract the union of 26 to get 5.","There are ~15-5=10~ maps showing only roads.","ordered");
ask("A map outside B",maps+"A random map is chosen. Find ~P(B')~.",
  "vpPick",[11,5,10,4,6,0],"1/2","Outside B are rivers only and neither.",
  "There are ~11+4=15~ maps outside B.","The chance is ~15/30=1/2~.");
ask("Restrict the display",maps+"One map is chosen at random from those showing rivers. Find the probability that it does not show roads.",
  "vpPick",[11,5,10,4,1,1],"11/16","Use A as the pool.",
  "Of the 16 river maps, 5 also show roads.","The other 11 give the probability ~11/16~.");
ask("Both or neither",maps+"One map is chosen uniformly from all 30. Find the probability of both kinds of feature or neither.",
  "vpPick",[11,5,10,4,10,0],"3/10","Combine the overlap and outside regions.",
  "These disjoint regions contain ~5+4=9~ maps.","The probability is ~9/30=3/10~.");
ask("Take two maps",maps+"Two different maps are chosen at random. Find the probability that both show roads. Read R as roads and B as no roads in the tree.",
  "cpDraw",[15,15,1,0],"7/29","One of the 15 road maps is gone after a successful first selection.",
  "The two chances are ~15/30~ and ~14/29~.","Multiply for ~7/29~.");

section("One set inside another",sets,5,[37,38],"If every member of A belongs to B, then A is a subset of B. There can be no members in A only.",
  ["A nested count","All 9 painted bowls are handmade and 16 bowls are handmade. The part of the handmade set outside painted contains ~16-9=7~ bowls."]);
const museum="A museum has 50 coins. All 12 gold coins (A) belong to the collection of 32 ancient coins (B). ";
ask("Choose the relationship",museum+"Which statement must be true?",
  "prNested",[12,20,18,0,0],"A is a proper subset of B","A proper subset lies entirely inside the other set and is smaller.",
  "Every coin in A is in B, so none lies in A only.","B also has 20 coins outside A. Hence A is a proper subset of B.",["A and B are disjoint","A is a proper subset of B","B is a subset of A","A and B are equal"]);
ask("The ring between the sets",museum+"Give the probability that a random coin is ancient but not gold, then the probability of gold given ancient.",
  "prNested",[12,20,18,2,0],["2/5","3/8"],"Change the pool only for the second part.",
  "The ring holds ~32-12=20~ of the 50 coins, giving ~2/5~.","Within B, 12 of the 32 coins are gold. This gives ~3/8~.","ordered");

section("Exit check",reverse,5,[39,40,41],"Choose the representation, state the condition if any and check the scale of each probability.");
ask("Exit · repeated independent spins","A spinner has 2 red and 5 blue equal sectors. Find the probability of exactly one red in two independent fair spins.",
  "tpRepeat",[2,5,0],"20/49","The two mixed paths have the same area.",
  "RB and BR each have probability ~10/49~.","They are disjoint, so the chance is ~20/49~.");
ask("Exit · no replacement","Two random draws without replacement are made from 2 red and 5 blue counters. Find the probability of exactly one red.",
  "cpDraw",[2,5,0,0],"10/21","The second draw has six possible counters.",
  "Each mixed order has probability ~10/42~.","Adding gives ~20/42=10/21~.");
ask("Exit · given a match","Two random draws without replacement are made from 2 red and 5 blue counters. Given that the colours match, what is the probability that both counters are red?",
  "cpDraw",[2,5,0,0],"1/11","Only the matching paths can occur.",
  "There are ~2(1)=2~ red pairs and ~5(4)=20~ blue pairs.","The red share is ~2/(2+20)=1/11~.");

export const treesReviewDeck=assemble(course[134],groups,cards,{model:"tpArea",seed:[2,1,1,3,9]},{
  hook:"Three problems start with two red and five blue objects. Will two spins, two draws and two draws with a known match give the same probabilities?",
  objective:"Choose between a grid, a tree, a table and a Venn diagram, then calculate a probability or justify a prediction.",
  success:"I can explain when the second fork changes, choose the correct denominator and use a second representation to check a result.",
  codes:"C8.1 / E8.1 · C8.2 / E8.2 · C8.3 / E8.3 · E8.4 · C1.2 / E1.2",
  homework:"Use three red and four blue counters. Work out the probability of a match with and without replacement. For the second experiment, find the red share of matching pairs. Check with an ordered list.",
  examples,notes:[
    ["Core and Extended","A grid lists equally likely ordered pairs when the rows and columns are equally likely and independent. A tree can show unequal or changing chances."],
    ["Combine paths","Multiply along a path. Add across successful, mutually exclusive paths. Check that all leaves together have weight 1."],
    ["Estimation","Use hits divided by trials to estimate a chance. Multiply the estimate by the number of future trials to forecast a count."],
    ["Overlaps","The union counts the overlap once. A subset has no members outside its containing set."],
    ["Extended","For a draw without replacement, update the counters first. For a condition, keep all consistent paths and divide by their total weight."],
    ["A final check","Reverse the order of two draws. From one mixed bag, RB and BR have equal probabilities. Different first and second bags can break that symmetry."]
  ]
});
