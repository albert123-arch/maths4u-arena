import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const tree="prob-trees-with-replacement",grid="prob-sample-spaces",two="prob-two-set-venn",
  sample="prob-relative-frequency",single="prob-single-events",three="sets-three-regions";

section("Each fork halves the chance",tree,6,[1,2,3],"Draw one branch for each possible next result. A path records the results in order. Fair independent choices split a path probability equally.",
  ["A bag of two counters","Choose red or blue with equal chances, put the counter back and mix. The four paths RR, RB, BR and BB each have probability ~1/2\\times1/2=1/4~."]);
ask("First split","A machine independently displays R or B with equal chances each time. On the first display, give the number of branches and the probability of R.",
  "boTree",[1,1,1,1,0],[2,"1/2"],"List the possible displays before assigning chances.",
  "There are two possible letters. One branch leaves the start for each letter.","The equal chances total 1, so the probability on each branch is one half.","ordered");
ask("One exact route","A fair two-colour wheel has equally likely R and B. Spin twice independently. Give the number of ordered colour outcomes and the probability of RB.",
  "boTree",[1,1,2,2,0],[4,"1/4"],"Add two new branches to each first outcome.",
  "There are ~2\\times2=4~ paths. RB follows R first and B second.","Each step has probability one half. Their product is one quarter.","ordered");
ask("A third display","A fair two-colour display gives R or B three times independently. Give the number of leaves and the probability of the single path BRB.",
  "boTree",[1,1,3,6,0],[8,"1/8"],"Each extra display doubles the number of leaves.",
  "There are ~2^3=8~ equally likely paths.","BRB is one path, so its probability is ~1/8~.","ordered");

section("Organise ordered outcomes",grid,7,[4,5,6],"Use one row for each first outcome and one column for each second outcome. An event is a collection of cells.",
  ["Keep order visible","The pairs (1, 3) and (3, 1) give the same total but different first results. They occupy separate cells."]);
ask("A sum on a grid","Independent fair spinners show 1 to 3 and 1 to 4. Give the total number of ordered outcomes then the probability of a sum of 5.",
  "psGrid",[3,4,1,5],[12,"1/4"],"Look for every pair adding to 5.",
  "The grid contains 12 cells. The successful pairs are (1, 4), (2, 3) and (3, 2).","All cells are equally likely, giving ~3/12=1/4~.","ordered");
ask("Inspect the six labels","A fair die has labels 1 to 6. Let A be an even result and B a multiple of 3. Find the probability that a single roll is in both A and B.",
  "thCards",[6,1,6,0],"1/6","Represent the six equally likely faces by the six number labels in the lab.",
  "The sets are {2, 4, 6} and {3, 6}. Only 6 occurs in both.","One successful face out of six gives ~1/6~.");
ask("Two independent dice","A fair red die and a fair blue die each have the numbers 1 to 6. Find the probability that exactly one die shows 4.",
  "psEvent",[6,6,4,4],"5/18","Keep the row and column for 4 but exclude the double.",
  "Five outcomes have red 4 only, and five have blue 4 only.","The probability is ~10/36=5/18~. The double (4, 4) is excluded.");

section("Choose a region",two,6,[7,8],"Add counts for disjoint regions. Count the overlap once when either event is accepted.",
  ["A two-club survey","In a group of 20, six attend only art, three attend both art and sport and five attend only sport. The remaining six attend neither, so the probability of at least one is 14/20."]);
const clubs="A group has 9 in art only, 4 in both art and coding, 5 in coding only and 6 in neither. Select a member uniformly. ";
ask("At least one club",clubs+"Give the group size then the probability of membership in at least one club.",
  "peVenn",[9,4,5,6,1],[24,"3/4"],"Add all four regions for the total.",
  "The group size is ~9+4+5+6=24~. At least one club includes 18 members.","Hence ~P(A\\cup B)=18/24=3/4~.","ordered");
ask("Exactly one club",clubs+"Find the probability of membership in exactly one of the two clubs.",
  "peVenn",[9,4,5,6,3],"7/12","The four in the overlap do not count.",
  "The single-club regions total ~9+5=14~.","Divide by 24 to get ~14/24=7/12~.");

section("Extended · use the centre first",three,7,[9,10,11],"In a three-set diagram each pair total includes the central region unless the word only rules it out.",
  ["A shared workshop","Of 8 people in both A and B, 3 also belong to C. The region in A and B only contains ~8-3=5~ people."]);
const survey="Of 40 makers, 18 use A, 16 use B and 14 use C. Pair totals AB, AC and BC are 7, 6 and 5, including 2 who use all three. One maker is chosen at random. ";
const counts=[40,18,16,14,7,6,5,2];
ask("Two tools but no third",survey+"Find the probability of A and B but not C.",
  "seTriple",counts,"1/8","Remove the central count from AB.",
  "The required region contains ~7-2=5~ people.","The probability is ~5/40=1/8~.");
ask("Exactly two tools",survey+"Find the probability of exactly two tools.",
  "seTriple",counts,"3/10","There are three separate regions with exactly two tools.",
  "Their counts are ~7-2=5~, ~6-2=4~ and ~5-2=3~.","They total 12, giving ~12/40=3/10~.");
ask("Outside all three sets",survey+"Find the probability that the chosen maker uses none of these tools.",
  "seTriple",counts,"1/5","Calculate the union and subtract from 40.",
  "The union contains ~18+16+14-7-6-5+2=32~ makers.","The remaining 8 use none. This gives ~8/40=1/5~.");

section("From a sample to a forecast",sample,6,[12,13],"Use hits divided by trials to estimate a probability. Multiply that estimate by the future trial count to forecast a frequency.",
  ["Estimate with care","Eight successes in 20 trials give a relative frequency of 0.4. Across 50 similar trials expect about 20 successes. Actual counts vary."]);
ask("A missing label","A sorting device reads 57 of 75 labels correctly. Estimate the probability of an incorrect reading and the number of incorrect readings among 200 similar labels.",
  "chTally",[18,57],["6/25",48],"Treat an incorrect reading as a hit in the tally.",
  "There were ~75-57=18~ incorrect readings. Their relative frequency was ~18/75=6/25~.","The forecast is ~200(6/25)=48~ incorrect readings.","ordered");
ask("Repeat under similar conditions","A game gives a prize on 21 of 60 trials. Using the observed rate, how many prizes would be expected in the next 340 trials?",
  "chRun",[35,340,1],119,"Estimate the chance first. Compare several runs in the lab.",
  "~21/60=0.35~. Multiply by the new trial count.","The expected number is ~340(0.35)=119~. A single observed count may differ.");

section("Complete every fork",grid,7,[14,15,17],"Draw the first set of branches once. Start a complete copy of the next set at each endpoint.",
  ["A pass code","Choose a colour R or B, then a digit 1, 2 or 3. The leaves are R1, R2, R3, B1, B2 and B3. Check there are six by multiplying 2 by 3."]);
ask("Choose a badge","A badge uses one letter A, B or C followed by one number 1 or 2. Draw the tree. Give the number of branches from the start and the total number of leaves.",
  "boOrder",[3,2,1,0],[3,6],"Give each letter its own number choices.",
  "There are three first branches. The leaves are A1, A2, B1, B2, C1 and C2.","Each of the three letters gives two endings, so there are six leaves.","ordered");
ask("A missing ending","The full tree uses letters A, B or C and digits 1, 2 or 3. A list contains A1, A2, A3, B1, B3, C1, C2, C3. Give the position of the missing letter in the alphabet then its digit.",
  "boOrder",[3,3,4,0],[2,2],"Check each letter in turn for the three digits.",
  "The B group is missing B2.","B is letter number 2, and the digit is 2.","ordered");
ask("Count all the line segments","A tree first branches into A and B. Each branch then splits into three numbered endings. How many branch segments are drawn in total, including the first two?",
  "boOrder",[2,3,3,0],8,"Count the segments at each stage separately.",
  "There are two first-stage segments. Each creates three second-stage segments.","The total is ~2+2(3)=8~. There are only six completed paths.");
ask("Path or event?","A letter A or B is chosen, then a digit 1, 2 or 3. Which list gives the event that the digit is odd?",
  "boOrder",[2,3,3,1],"A1, A3, B1, B3","An event can contain more than one complete path.",
  "The odd digits are 1 and 3. Pair both with each letter.","The four paths are A1, A3, B1 and B3.",["A1, B3","A1, A3, B1, B3","A1, A2, A3"]);

section("Replace and remix",tree,7,[18,19,20,21],"With replacement, the same counters are available before the next random draw. The branch probabilities at the second stage repeat.",
  ["Unequal branches","A bag holds one red and three blue counters. With replacement each draw gives red with probability one quarter. RR has probability 1/16 while BB has probability 9/16."]);
const bag="A bag holds 3 red and 5 blue counters. Draw at random, replace and mix, then draw again. ";
ask("Labels at the first split",bag+"Give the probabilities of R and B in that order on the first draw.",
  "boTree",[3,5,2,1,0],["3/8","5/8"],"Count the counters, not the number of colour names.",
  "Eight counters are equally likely. Three are red and five are blue.","The two probabilities are ~3/8~ and ~5/8~. Their sum is 1.","ordered");
ask("After a blue start",bag+"At the fork after B, give the probability on the branch to R.",
  "boTree",[3,5,2,3,1],"3/8","The first blue counter was put back.",
  "Before the next draw all 8 counters are available again.","The branch to red has probability ~3/8~ regardless of the first colour.");
ask("All ordered outcomes",bag+"Draw the full tree. Give the number of distinct colour paths and the number of ordered pairs of individual counters if they have unique labels.",
  "boTree",[3,5,2,2,0],[4,64],"Distinguish a colour label from a counter identity.",
  "The four colour paths are RR, RB, BR, BB. Each draw can select any one of 8 individual counters.","There are ~8\\times8=64~ ordered counter pairs. The colour paths are not equally likely.","ordered");
ask("Count the pairs behind RB",bag+"How many ordered pairs of individually numbered counters produce red then blue?",
  "boTree",[3,5,2,2,1],15,"The first counter has to be one of three and the second one of five.",
  "For each of the 3 red starts there are 5 blue endings.","The count is ~3(5)=15~.");

section("Read the ending carefully",single,6,[22,23,24],"Separate the order of the colours from the number of colours present. Check that your chosen paths satisfy every part of the event.",
  ["First or last","With three draws, RBB starts with red, BBR ends with red and RBR does both. The paths must be read from left to right."]);
ask("Which paths qualify?",bag+"Select every path that contains a red counter at least once.",
  "boTree",[3,5,2,2,0],"RR|RB|BR","Exclude the path with no red.",
  "RR contains two reds. RB and BR each contain one.","BB is the only path to omit. Select RR, RB and BR.",["RR","RB","BR","BB"]);
ask("What makes a red ending?",bag+"Give the number of colour paths ending in red then the number of individual ordered pairs ending in red.",
  "boTree",[3,5,2,3,1],[2,24],"Either colour may come first.",
  "The paths are RR and BR. The first draw has 8 possibilities and the last has 3.","The total is 2 colour paths and ~8(3)=24~ pairs.","ordered");
ask("A single-event check",bag+"Find the probability of a red ending by counting individual pairs.",
  "boTree",[3,5,2,3,0],"3/8","Count all successful ordered pairs out of 64.",
  "RR gives 9 pairs and BR gives 15 more.","The probability is ~24/64=3/8~, the same as the single-draw probability of red.");

section("Extend to three stages",tree,4,[25],"Create the same final fork from each unfinished path. Check your list using the number of leaves.",
  ["Check a final fork","If the first two results are RB, the two extensions are RBR and RBB. Both begin with the same ordered pair."]);
ask("Exactly two red results","Draw three times with replacement from a bag of 2 red and 3 blue counters. Give the number of colour paths and then the number with exactly two red results.",
  "boTree",[2,3,3,3,0],[8,3],"List paths by the location of the one blue result.",
  "The full tree has 2 × 2 × 2 = 8 leaves.","The paths with exactly two red results are BRR, RBR and RRB. There are three.","ordered");

section("Exit check",tree,4,[26,27,28],"Count complete paths. Check the labels at one fork and decide whether the paths have equal probabilities.");
ask("Exit · match a grid","Select one letter from A, B, C and then one digit from 1, 2, 3. Give the number of complete outcomes followed by the number ending in 2.",
  "boOrder",[3,3,5,0],[9,3],"Give each letter its own set of endings.",
  "There are ~3\\times3=9~ leaves.","A2, B2 and C2 are the three paths ending in 2.","ordered");
ask("Exit · restore the bag","A bag has 7 red and 4 blue counters. A red counter is drawn, returned and mixed in. Find the probability of blue on the next random draw.",
  "boTree",[7,4,2,2,0],"4/11","Count the counters after replacement.",
  "The bag again contains 11 counters.","Four of them are blue, so the required probability is ~4/11~.");
ask("Exit · compare the paths","Two random draws with replacement use a bag of 2 red and 4 blue counters. How many individual counter pairs give BB, then how many give RR?",
  "boTree",[2,4,2,4,1],[16,4],"Each path has two choices of individual counter to count in sequence.",
  "For BB there are 4 possible counters at each draw, giving 16 ordered pairs.","For RR there are 2 choices at each stage, giving 4 pairs. Equal numbers of branches do not guarantee equally likely paths.","ordered");

export const treeOutcomesDeck=assemble(course[130],groups,cards,{model:"boTree",seed:[1,1,2,2,0]},{
  hook:"Two red and five blue counters give four colour paths over two draws. Does each path have a one-in-four chance?",
  objective:"Build a complete outcome tree, match its leaves to a grid or an event and label branches correctly when an object is replaced.",
  success:"I can distinguish branches from complete paths, identify equally likely outcomes and check the probabilities at each fork.",
  codes:"C8.3 / E8.3 · C8.1 / E8.1 · C1.2 · E1.2 · C8.2 / E8.2",
  homework:"Design a two-stage code. Show all outcomes as both a tree and an ordered grid. Change the chances without changing the possible labels. Explain which counts remain unchanged.",
  examples,notes:[
    ["Core route","Use Q1–8 and Q12–28 for sample spaces, forecasts and complete trees. Q9–11 use Extended three-set reasoning."],
    ["Path","Read a complete path from the start to one leaf. RB and BR are different ordered results."],
    ["A fork","Label each outgoing branch by what can happen next. Exhaustive alternatives at a fork have probabilities totalling 1."],
    ["Replacement","Put the drawn object back and mix. The next draw uses the original counts again."],
    ["Counting","Divide favourable by total counts only when the individual outcomes counted are equally likely."],
    ["Forecast","A sample rate estimates a chance. Multiply it by the next trial count to forecast an expected frequency."]
  ]
});
