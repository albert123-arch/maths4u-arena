import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const trees="prob-trees-with-replacement",single="prob-single-events";

section("Multiply along a path",trees,7,[1,2,3],"Follow one complete path from the start. Multiply the probability of reaching a fork by the branch probability from that fork.",
  ["A path of two draws","The first bag has 2 red and 3 blue counters. The second has 3 red and 1 blue. Draw one at random from each independently. Red then blue has chance ~2/5\\times1/4=1/10~."]);
const fair="A wheel with equal red and blue halves is spun twice independently. ";
ask("One red then one blue",fair+"Find the probability of red followed by blue.",
  "boTree",[1,1,2,2,1],"1/4","The first colour is specified, and so is the second.",
  "The first red has probability one half. After that, blue has probability one half.","Multiply to get ~P(RB)=1/2\\times1/2=1/4~.");
ask("Only the first result matters",fair+"Find the probability of starting on blue by summing the relevant path probabilities.",
  "tpRepeat",[1,1,0],"1/2","The second spin may be red or blue.",
  "The paths BR and BB are disjoint, each with probability one quarter.","Adding gives ~1/4+1/4=1/2~, matching the first split.");
ask("Three specified colours","A fair red-blue wheel is spun independently three times. Find the probability of blue, then red, then red.",
  "boTree",[1,1,3,5,0],"1/8","Draw one further fork for the third result.",
  "The specified sequence is BRR. Each of its three branch probabilities is one half.","Multiply all three to get ~1/2\\times1/2\\times1/2=1/8~.");

section("Add different routes",trees,7,[4,5,6],"A single experiment ends at one leaf only. To find an event probability, add every included leaf once.",
  ["One of each","On two independent fair spins the event one red uses RB and BR. The routes have total probability ~1/4+1/4=1/2~."]);
ask("Matching colours",fair+"Find the probability that both spins show the same colour.",
  "tpRepeat",[1,1,0],"1/2","A match could be two reds or two blues.",
  "RR and BB have probabilities ~1/4~ each.","They cannot occur together, so add them to get ~1/2~.");
ask("At least one blue",fair+"Find the probability that blue appears at least once.",
  "tpRepeat",[1,1,0],"3/4","List RB, BR and BB, or exclude RR.",
  "No blue means RR, with probability ~1/4~.","The remaining probability is ~1-1/4=3/4~.");
ask("Two of three","Spin a fair red-blue wheel three times independently. Find the probability of exactly two blue results.",
  "boTree",[1,1,3,4,1],"3/8","Place the single red result at the start, middle or end.",
  "The paths RBB, BRB and BBR each have probability ~1/8~.","Add the three distinct paths for ~3/8~.");

section("A replacement experiment",trees,7,[7,8,10],"Replacing and remixing restores the contents of the bag. The chances at the next fork are unchanged. Different paths can still have different weights.",
  ["Count the pairs","From a bag with 1 red and 2 blue counters, returning the first draw gives nine equally likely ordered pairs of individual counters. Four pairs have two blue counters."]);
const returnBag="A bag holds 2 red and 3 blue beads. Draw at random twice, replacing and mixing after the first draw. ";
ask("Repeat the less likely colour",returnBag+"Find the probability of RR.",
  "tpRepeat",[2,3,1],"4/25","Use the same red chance on both draws.",
  "Both branches on the selected path have probability ~2/5~.","Their product is ~2/5\\times2/5=4/25~.");
ask("A mixed pair",returnBag+"Find the probability of exactly one red.",
  "tpRepeat",[2,3,0],"12/25","There are two possible orders.",
  "~P(RB)=2/5\\times3/5=6/25~. Reversing the order gives another ~6/25~.","The sum is ~12/25~.");
ask("No more than one blue",returnBag+"Find the probability of at most one blue bead.",
  "peTree",[2,3,2,3,7],"16/25","Exclude the one path that has two blues.",
  "~P(BB)=3/5\\times3/5=9/25~.","The remaining probability is ~1-9/25=16/25~.");
ask("Check the partition",returnBag+"Give the probability of two matching colours then the probability of two different colours.",
  "tpRepeat",[2,3,0],["13/25","12/25"],"Group the four leaves into two disjoint events.",
  "The matching paths RR and BB give ~4/25+9/25=13/25~.","The other paths give ~1-13/25=12/25~. Their sum with the matching probability is 1.","ordered");

section("Use different bags",trees,7,[11,12,13],"Keep the bag names on the tree. Different stages can have different probabilities even when the draws are independent.",
  ["Read the correct fork","Bag 1 gives red with probability 0.7. Bag 2 gives red with probability 0.2. A blue followed by a red has chance ~0.3\\times0.2=0.06~."]);
const bags="Bag A has 3 red and 1 blue counter. Bag B has 2 red and 3 blue counters. Take one at random from A, then independently one from B. ";
ask("Two red counters",bags+"Find the probability of red from both bags.",
  "peTree",[3,1,2,3,1],"3/10","Use the red branch for each bag.",
  "The red chances are ~3/4~ for A and ~2/5~ for B.","Multiply along RR to obtain ~6/20=3/10~.");
ask("The two mixed paths",bags+"Select every path giving exactly one blue.",
  "tpArea",[3,1,2,3,0],"RB|BR","Check the number of B labels in the path, where B means blue.",
  "A blue may be last (RB) or first (BR).","RR has none and BB has two. Only the two mixed paths qualify.",["RR","RB","BR","BB"]);
ask("Compare the two orders",bags+"Give ~P(RB)~ then ~P(BR)~, with R for red and B for blue.",
  "tpArea",[3,1,2,3,0],["9/20","1/10"],"For RB the blue comes from the second bag. For BR it comes from the first.",
  "~P(RB)=3/4\\times3/5=9/20~.","~P(BR)=1/4\\times2/5=2/20=1/10~. The two orders need not be equally likely.","ordered");

section("Compare path areas",trees,7,[14,15],"Think of the whole area as probability 1. A column width represents the first branch and a row height represents the second.",
  ["A product rectangle","If the first red chance is 0.4 and the second blue chance is 0.75, the RB rectangle covers ~0.4\\times0.75=0.3~ of the area."]);
ask("Add the mixed rectangles",bags+"What fraction of the area diagram represents a different colour from each bag?",
  "tpArea",[3,1,2,3,6],"11/20","Highlight RB and BR. Compare each rectangle with the whole.",
  "Their areas are ~3/4\\times3/5=9/20~ and ~1/4\\times2/5=2/20~.","The two regions share no area. Add to get ~11/20~.");
ask("One or more red counters",bags+"Find the probability of at least one red.",
  "tpArea",[3,1,2,3,8],"17/20","Find the area excluded from the event.",
  "The BB rectangle has area ~1/4\\times3/5=3/20~.","All other paths contain red. The required probability is ~1-3/20=17/20~.");

section("Independent devices",trees,7,[16,17,18],"A probability tree can represent unequal independent events in any context. Define what the two labels mean at each stage.",
  ["A change of labels","If each event is a successful delivery, read R as on time and B as late. The two mixed paths mean exactly one delivery is on time."]);
const checks="Two independent checks pass with probabilities 0.8 and 0.6 in that order. Read R as pass and B as fail. ";
ask("Where is the complement?",checks+"Which path is the complement of at least one pass?",
  "tpArea",[4,1,3,2,0],"BB","Which outcome contains no R?",
  "At least one pass includes RR, RB and BR.","Only BB fails both checks.",["RR","RB","BR","BB"]);
ask("One pass only",checks+"Find the probability of exactly one pass as a decimal.",
  "tpArea",[4,1,3,2,6],.44,"Use both off-diagonal rectangles.",
  "A pass then a fail has area ~0.8(0.4)=0.32~. A fail then a pass has area ~0.2(0.6)=0.12~.","The disjoint areas sum to 0.44.");
ask("Compare successes and failures",checks+"Give the probabilities of two passes then two failures as decimals.",
  "peTree",[4,1,3,2,6],[.48,.08],"Use the RR and BB paths separately.",
  "Both pass with probability ~0.8(0.6)=0.48~.","Both fail with probability ~0.2(0.4)=0.08~. Together with 0.44 these sum to 1.","ordered");

section("Test a claim",trees,7,[19,20,21],"Use all four path probabilities to test a statement about one stage. Check whether a shortcut relies on equal chances.",
  ["A useful total","With independent red probabilities p and q, the two red-ending paths total ~pq+(1-p)q=q~."]);
const wheels="Two independent wheels have equal sectors. The first has 1 red and 4 blue sectors. The second has 5 red and 3 blue sectors. ";
ask("Reverse the usual favourite",wheels+"Find the probability of blue then red.",
  "tpArea",[1,4,5,3,4],"1/2","Use the larger chance on each wheel.",
  "~P(BR)=4/5\\times5/8~.","The product is ~20/40=1/2~.");
ask("Area of the two matches",wheels+"What fraction of the sample area gives matching colours?",
  "tpArea",[1,4,5,3,9],"17/40","Use the two same-colour rectangles.",
  "RR has area ~1/5\\times5/8=5/40~. BB has area ~4/5\\times3/8=12/40~.","Their sum is ~17/40~.");
ask("Both ways to finish blue",wheels+"Give ~P(RB)~ then the probability of any blue finish.",
  "tpArea",[1,4,5,3,10],["3/40","3/8"],"A blue finish includes RB and BB.",
  "~P(RB)=1/5\\times3/8=3/40~.","Add ~12/40~ for BB to get ~15/40=3/8~, matching the second wheel alone.","ordered");

section("Read a single stage",single,6,[22,23],"At any fork all next branches must total 1. When the first split is forgotten, collect all leaves with the required ending.",
  ["Catch a double count","The event first red includes RR and RB. The event last red includes RR and BR. Counting RR twice would overstate their union."]);
ask("Is doubling justified?",wheels+"A learner doubles ~P(RB)~ to find the probability of different colours. Which fact explains the error?",
  "tpArea",[1,4,5,3,6],"The mixed paths have unequal probabilities","Compare the two products.",
  "RB has probability ~3/40~ but BR has probability ~20/40~.","Their sum is ~23/40~, whereas doubling RB would give only ~6/40~.",
  ["The wheels must have equal sizes","The mixed paths have unequal probabilities","The paths overlap"]);
ask("Recover a first-stage probability","In a two-draw probability area diagram, the RR, RB and BR areas are 0.18, 0.12 and 0.42. Give the missing BB area and then the probability of a first blue.",
  "tpArea",[3,7,3,2,0],[.28,.7],"Complete the unit area and then combine BR and BB.",
  "The missing area is ~1-0.18-0.12-0.42=0.28~.","The first-blue area is ~0.42+0.28=0.70~.","ordered");

section("Exit check",trees,5,[24,25,26],"Identify the permitted leaves, multiply within each and add across disjoint outcomes.");
ask("Exit · order matters","A bag has 5 red and 3 blue beads. Draw twice with replacement and mixing. Find the probability of blue then red.",
  "tpRepeat",[5,3,0],"15/64","Only one order qualifies.",
  "The first blue has probability ~3/8~. After replacement, red has probability ~5/8~.","The product is ~15/64~.");
ask("Exit · unequal stages","Two independent machines show red with probabilities 0.3 and 0.8. Each otherwise shows blue. Find the probability of exactly one red as a decimal.",
  "tpArea",[3,7,4,1,0],.62,"Include red first and red second.",
  "The path probabilities are ~0.3(0.2)=0.06~ and ~0.7(0.8)=0.56~.","Add to get 0.62.");
ask("Exit · complement","A bag has 4 red and 5 blue counters. Select twice at random with replacement and mixing. Find the probability of at least one blue.",
  "tpRepeat",[4,5,0],"65/81","Subtract the probability of RR from 1.",
  "~P(RR)=4/9\\times4/9=16/81~.","The required probability is ~1-16/81=65/81~.");

export const treeProbabilityDeck=assemble(course[131],groups,cards,{model:"tpArea",seed:[3,1,2,3,6]},{
  hook:"Two paths each contain one red and one blue. Could one path be more than four times as likely as the other?",
  objective:"Calculate probabilities from independent tree branches, connect each path to its area and avoid double counting when combining events.",
  success:"I can justify which paths to include, multiply their branch weights and check my sum using the complement or an area diagram.",
  codes:"C8.3 / E8.3 · C8.1 / E8.1",
  homework:"Choose two different red-blue spinners. Draw a tree and matching area diagram. Find the probability of exactly one red, then redesign one spinner to make the mixed paths equally likely.",
  examples,notes:[
    ["Core and Extended","Trace the complete path first. These experiments use independent stages or replacement with mixing."],
    ["At a fork","Outgoing probabilities sum to 1. Two branches need not have equal weight."],
    ["Along a path","Multiply successive branch probabilities. A single order such as red then blue has just one leaf."],
    ["Across leaves","Different complete paths are mutually exclusive. Add every accepted path exactly once."],
    ["Area check","With independent stages, column width times row height gives the joint probability. All four rectangles cover one unit of area."],
    ["Shortcut","At least one red is the complement of no red. Subtract the probability of the all-blue path from 1."]
  ]
});
