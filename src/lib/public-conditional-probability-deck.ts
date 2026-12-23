import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const groupsKey="prob-conditional-groups",draw="prob-trees-without-replacement",routes="prob-conditional-trees";

section("Which outcomes remain?",groupsKey,5,[1,2,4],"Given information changes the pool. In a tree, keep whole paths consistent with that information, then compare the successful weight with the remaining weight.",
  ["A condition narrows the choice","Among 20 pupils, 8 play chess and 3 of those also swim. A random chess player swims with probability ~3/8~. The denominator is the chess group size."]);
ask("Choose the denominator","A survey has 60 people. Of the 25 who cycle, 12 walk to the station on wet days. Six non-cyclists do the same. Given that a randomly chosen person cycles, which number is the denominator for the chance of walking on a wet day?",
  "cpTable",[12,13,6,29,1,1],"25","Let row A stand for cyclists. Only this row is available.",
  "The condition rules out the 35 people outside the cycling group.","Twelve of the 25 cyclists walk on wet days. The relevant fraction is ~12/25~.",["12","25","35","60"]);
const fair="A fair wheel with equal red (R) and blue (B) halves is spun independently twice. ";
ask("First result known",fair+"Given that the first spin is red, select all possible paths.",
  "cpRoutes",[1,1,1,1,1,1,0,1],"RR|RB","Read the first letter in each path.",
  "A first blue would contradict the information.","RR and RB remain possible. Each now has conditional probability one half.",["RR","RB","BR","BB"]);
ask("A different condition",fair+"Given that there is at least one red, find the chance of two reds.",
  "cpRoutes",[1,1,1,1,1,1,1,5],"1/3","Exclude only BB.",
  "RR, RB and BR were equally likely. All three remain.","One of the three is RR, so the probability is ~1/3~.");
ask("Read a vertical bar","In a group, 7 do art only, 5 do both art and sport, 3 do sport only and 5 do neither. For a random pupil find ~P(\\text{art}\\mid\\text{sport})~, the probability of art given sport.",
  "givenGroup",[5,7,3,5,4,1],"5/8","The condition is to the right of the bar.",
  "There are ~5+3=8~ sports participants.","Five of them also do art, so the probability is ~5/8~.");

section("Keep the first counter out",draw,6,[5,7,9],"Without replacement the bag loses one counter. Both possible second forks have the same new total but different numbers of each colour.",
  ["A changed fork","From 4 red and 3 blue, remove a blue. The next draw has red probability ~4/6~ and blue probability ~2/6~. Check that they sum to 1."]);
const bag="A bag contains 5 red and 3 blue counters. Draw two at random without replacement. ";
ask("After a red",bag+"Given a first red, give the probabilities of a second red and a second blue, in order.",
  "cpDraw",[5,3,1,1],["4/7","3/7"],"Cross out one red before counting.",
  "Seven counters remain, 4 red and 3 blue.","The two chances are ~4/7~ and ~3/7~. They total 1.","ordered");
ask("After a blue",bag+"If the first counter was blue, what is the chance the second is red?",
  "cpDraw",[5,3,4,2],"5/7","All the red counters are still available.",
  "Removing one blue leaves 5 red and 2 blue.","The red chance at this fork is ~5/7~.");
ask("Both red from the start",bag+"Find the probability of RR before either counter is drawn.",
  "cpDraw",[5,3,1,0],"5/14","Include the probability of a first red.",
  "A first red has chance ~5/8~. Given red, another red has chance ~4/7~.","Multiply to get ~20/56=5/14~.");
ask("Red then blue",bag+"Find the probability of red followed by blue.",
  "cpDraw",[5,3,2,0],"15/56","Leave all three blue counters in the second fork.",
  "The first red chance is ~5/8~ and the next blue chance is ~3/7~.","The product is ~15/56~.");
ask("Both mixed paths",bag+"Find the probability of one of each colour in either order.",
  "cpDraw",[5,3,0,0],"15/28","The orders RB and BR are disjoint.",
  "RB gives ~5/8\\times3/7=15/56~ and BR gives ~3/8\\times5/7=15/56~.","Together these give ~30/56=15/28~.");
ask("At least one red in two",bag+"Use a complement to find the probability of at least one red.",
  "cpDraw",[5,3,8,0],"25/28","Only two blues fail.",
  "The probability of BB is ~3/8\\times2/7=3/28~.","Subtract from 1 to get ~25/28~.");
ask("One blue left","A tin has 6 red and 1 blue button. Two are chosen randomly without replacement. Give the chance of a second blue given a first blue, then the probability of BB.",
  "cpDraw",[6,1,8,2],[0,0],"What remains after the single blue is removed?",
  "No blue remains, so the blue branch has weight ~0/6=0~.","The whole path has probability ~1/7\\times0=0~.","ordered");

section("The same overlap, two questions",groupsKey,5,[12,14,15],"Changing which group is given changes the denominator. A diagram and a two-way table should tell the same story.",
  ["Reverse a question","If 4 pupils both dance and sing out of 10 dancers and 16 singers, the chance of singing given dancing is ~4/10~. The reverse chance is ~4/16~."]);
const walkers="Of 54 walkers, 32 carry a map (M), 24 carry a flask (F) and 10 carry neither. One walker is chosen at random. ";
ask("Complete the walking register",walkers+"Give the numbers with both, a map only and a flask only, in order.",
  "vpSurvey",[54,32,24,2,7,0],[12,20,12],"Use A for a map and B for a flask. Adjust Both until 10 are outside.",
  "There are 44 with at least one item. Both totals together give 56, so ~56-44=12~ have both.","Map only gives ~32-12=20~. Flask only gives ~24-12=12~.","ordered");
ask("A map and a flask",walkers+"Find the probability of carrying both before receiving any further information.",
  "vpPick",[20,12,12,10,2,0],"2/9","The full rectangle is the pool.",
  "There are 12 with both and 54 in all.","The probability is ~12/54=2/9~.");
ask("A flask is visible",walkers+"Find ~P(M\\mid F)~.",
  "vpPick",[20,12,12,10,3,2],"1/2","Use A for maps and B for flasks. Keep the 24 with a flask.",
  "Among 24 flask carriers there are 12 with maps.","This gives ~12/24=1/2~.");
ask("Reverse the condition",walkers+"Find ~P(F\\mid M)~. In the table, A means map and Y means flask.",
  "cpTable",[12,20,12,10,1,1],"3/8","Use row A as the denominator.",
  "There are 32 map carriers and 12 have a flask.","The probability is ~12/32=3/8~. The overlap is unchanged.");

section("Two orders and a complement",draw,6,[16,18,21],"For an ordered pair multiply the first chance by the next chance at the correct fork. Use two paths for one of each colour.",
  ["Two orders","From 2 red and 4 blue tokens, draw twice without replacement. Either specified mixed order has probability ~8/30~. One of each colour has probability ~16/30~."]);
const jar="A jar contains 4 red and 6 blue marbles. Choose two randomly without replacement. ";
ask("Build the blue fork",jar+"Give the first blue probability then the probability of another blue given the first was blue.",
  "cpDraw",[4,6,8,2],["3/5","5/9"],"The second probability is read after a removal.",
  "Initially there are 6 blues among 10, giving ~3/5~.","The blue fork now has 5 blues among 9, giving ~5/9~.","ordered");
ask("Blue followed by blue",jar+"What is the probability both marbles are blue?",
  "cpDraw",[4,6,8,0],"1/3","Follow the lower branch at each split.",
  "Blue then blue has chance ~6/10\\times5/9~.","This is ~30/90=1/3~.");
ask("Colours in a fixed order",jar+"What is the chance of blue followed by red?",
  "cpDraw",[4,6,4,0],"4/15","All four reds remain after blue.",
  "The two factors are ~6/10~ and ~4/9~.","Multiply for ~24/90=4/15~.");
ask("A red start",jar+"Find the probability of red followed by red.",
  "cpDraw",[4,6,1,0],"2/15","There will be three reds left.",
  "RR has probability ~4/10\\times3/9~.","This simplifies to ~12/90=2/15~.");
ask("Two matches",jar+"Find the probability of matching colours.",
  "cpDraw",[4,6,9,0],"7/15","A match can be RR or BB.",
  "The two disjoint probabilities are ~12/90~ and ~30/90~.","Adding gives ~42/90=7/15~.");
ask("Compare with replacement",jar+"Give the chance of different colours, then the chance if the first marble were replaced and mixed in.",
  "cpDraw",[4,6,6,0],["8/15","12/25"],"Compare two mixed orders with denominators 90 and 100.",
  "Without replacement the chance is ~2(4)(6)/90=8/15~.","With replacement it becomes ~2(4)(6)/100=12/25~. Removing the first colour favours a change.","ordered");

section("Conditional or joint?",draw,5,[22,24,26],"Given the first result, start at its fork. For a joint event start at the beginning. Given a final result, find all paths leading there.",
  ["A branch or a path","With a first red chance of ~2/5~ and a blue chance of ~3/4~ after red, the conditional chance is ~3/4~. The whole RB path has chance ~3/10~."]);
const discs="A box has 7 red and 2 blue discs. Two discs are drawn at random without replacement. ";
ask("Draw after blue",discs+"Find the chance of a second blue given that the first was blue.",
  "cpDraw",[7,2,8,2],"1/8","Remove the known blue.",
  "One blue and seven red discs remain.","The chance is ~1/8~.");
ask("Both blue discs",discs+"What is the probability of drawing both blues?",
  "cpDraw",[7,2,8,0],"1/36","Account for reaching the blue fork.",
  "The path has chance ~2/9\\times1/8~.","This gives ~2/72=1/36~.");
ask("A blue finish",discs+"Find the probability of a blue second disc by adding two paths.",
  "cpDraw",[7,2,10,0],"2/9","RB and BB end with blue.",
  "The path weights are ~14/72~ and ~2/72~.","Their sum is ~16/72=2/9~. The first and second positions have the same overall blue chance.");
ask("A single red disc",discs+"Find the probability of exactly one red disc.",
  "cpDraw",[7,2,6,0],"7/18","There are two orders for one red and one blue.",
  "RB and BR each have chance ~14/72~.","Their total is ~28/72=7/18~.");
ask("Start given the finish",discs+"The second disc is blue. Find the probability that the first disc was red. The table uses A for a red start and Y for a blue finish.",
  "cpTable",[14,42,2,14,1,3],"7/8","Each ordered pair of individual discs is equally likely. Use the blue-finish column.",
  "The possible blue finishes have ~7(2)=14~ pairs starting red and ~2(1)=2~ starting blue.","Among the 16 allowed pairs, 14 start red. The probability is ~14/16=7/8~.");

section("Read the words after given",groupsKey,5,[27,28,31],"A condition may exclude one group or restrict the choice to a union. Write the allowed number before calculating the chance.",
  ["Outside the group","In a survey of 50, 22 travel by bus. If 9 of the others walk, the walking probability given no bus is ~9/(50-22)~."]);
const clubs="Of 64 club members, 40 take part in coding (A), 29 in design (B) and 11 in neither. A member is chosen at random. ";
ask("Recover the coding overlap",clubs+"Give the numbers in both groups and in design only.",
  "vpSurvey",[64,40,29,5,7,0],[16,13],"The union has 53 members.",
  "Adding the group counts gives 69, so ~69-53=16~ take part in both.","Design only has ~29-16=13~ members.","ordered");
ask("No coding",clubs+"Given that the member does not code, what is the chance of design?",
  "vpPick",[24,16,13,11,6,4],"13/24","Only design alone and neither are possible.",
  "There are ~64-40=24~ non-coders. Of those, 13 take part in design.","The conditional probability is ~13/24~.");
const race="At a sports festival, 36 of 70 competitors run (A), 43 cycle (B) and 59 do at least one of these. A competitor is selected at random. ";
ask("Build a second diagram",race+"Give the number in both groups then the number outside both.",
  "vpSurvey",[70,36,43,9,7,0],[20,11],"Find how many were counted twice.",
  "Running plus cycling gives 79 entries for 59 distinct competitors. The overlap is 20.","The outside region holds ~70-59=11~ competitors.","ordered");
ask("One discipline only",race+"Find the probability of doing just one of running and cycling.",
  "vpSurvey",[70,36,43,20,5,0],"39/70","The condition has not been restricted to the union.",
  "There are ~59-20=39~ competitors in exactly one group.","Divide by all 70 competitors to get ~39/70~.");
ask("Only the union is eligible",race+"Given that the competitor runs or cycles or both, find the chance of doing exactly one.",
  "vpPick",[16,20,23,11,5,3],"39/59","Keep the same successful regions but discard neither.",
  "The two side regions still total ~16+23=39~.","The pool now contains 59 people, so the probability is ~39/59~.");

section("Known order or partial information?",draw,6,[32,34,36],"A first red is stronger information than at least one red. Compare the surviving paths. With unequal weights, counting path labels alone fails.",
  ["Use path weights","Suppose RR, RB, BR and BB have weights 3, 2, 2 and 1. Given at least one R, the RR chance is ~3/(3+2+2)=3/7~."]);
const sachet="A pouch holds 3 red and 2 blue tiles. Draw twice at random without replacement. ";
ask("List the four counts",sachet+"Give the numbers of ordered pairs of distinct tiles for RR, RB, BR and BB in that order.",
  "cpDraw",[3,2,0,0],[6,6,6,2],"Count individual tiles, including the order of two same-colour tiles.",
  "RR gives ~3(2)=6~, RB gives ~3(2)=6~, BR gives ~2(3)=6~ and BB gives ~2(1)=2~.","These counts sum to ~5(4)=20~ possible ordered pairs.","ordered");
ask("A specified red start",sachet+"Given a red first tile, what is the probability the other is red?",
  "cpDraw",[3,2,1,1],"1/2","Two red and two blue remain.",
  "The condition keeps the 6 RR and 6 RB pairs.","Six of these 12 have a second red. The chance is ~1/2~.");
ask("A red somewhere",sachet+"Given at least one red, find the probability of two red tiles.",
  "cpDraw",[3,2,1,5],"1/3","Keep BR as well as RR and RB.",
  "All except the 2 BB pairs are allowed. The denominator is 18.","Six pairs are RR. The probability is ~6/18=1/3~.");
ask("Different colours are known",sachet+"Given that the two colours are different, find the chance of red first.",
  "cpDraw",[3,2,3,7],"1/2","Only RB and BR qualify for the pool.",
  "The allowed orders have 6 pairs each.","RB has the requested start. Its share is ~6/12=1/2~.");
ask("A blue somewhere",sachet+"Given at least one blue, what is the probability both are blue?",
  "cpDraw",[3,2,8,6],"1/7","BB has fewer individual pairs than either mixed path.",
  "The allowed counts are 6, 6 and 2, giving 14 in total.","Only the 2 BB pairs qualify. Their share is ~2/14=1/7~.");
ask("An impossible condition","A box contains just one red tile and one blue tile. Both are drawn in random order without replacement. A note claims that their colours match. What is the probability of two reds given the note is true?",
  "cpDraw",[1,1,1,8],"Undefined","Check whether the condition is possible at all.",
  "Neither RR nor BB can occur. There are zero matching pairs.","There is no valid denominator. This conditional probability is undefined.",["0","1/2","1","Undefined"]);

section("Which denominator has changed?",draw,5,[38,40,42],"A known result can come from more than one path. Count them all, then check whether the event places any further restriction.",
  ["Read in reverse","If 6 equally likely pairs end in RB and 4 in BB, then among all pairs ending blue the share starting red is ~6/10~."]);
const balls="From 2 red and 4 blue balls choose two at random without replacement. ";
ask("A red finish",balls+"What is the chance of a red second ball?",
  "cpDraw",[2,4,5,0],"1/3","Add RR and BR.",
  "There are ~2(1)+4(2)=10~ ordered pairs ending red.","Among ~6(5)=30~ pairs their chance is ~10/30=1/3~.");
ask("Start blue given red last",balls+"Given a red second ball, find the chance of a blue start.",
  "cpDraw",[2,4,4,3],"4/5","The blue-start pairs contribute eight to the red-ending column.",
  "The 10 red-ending pairs contain 8 BR and 2 RR.","This gives ~8/10=4/5~.");
ask("Two blue given a match",balls+"Given a match, what is the chance of two blues?",
  "cpDraw",[2,4,8,8],"6/7","Compare the two same-colour path weights.",
  "There are ~4(3)=12~ BB pairs and ~2(1)=2~ RR pairs.","Of the 14 matching pairs, 12 are BB. The chance is ~6/7~.");
ask("Given at least one red",balls+"What is the chance of different colours given at least one red?",
  "cpDraw",[2,4,6,5],"8/9","Omit the 12 BB pairs.",
  "There are ~30-12=18~ allowed pairs. Each mixed order has 8 pairs.","The probability is ~16/18=8/9~.");
ask("Do we already know?",balls+"Given that the colours are different, find the probability there is at least one red.",
  "cpDraw",[2,4,7,7],1,"Check every surviving path.",
  "Both RB and BR contain a red. No other path is permitted.","All 16 possible mixed pairs succeed. The chance is 1.");

section("Two ways to arrive",routes,6,[43,45,46],"Give each letter a meaning at its own stage. When the second forks differ, multiply down each route separately. Add the routes that lead to the observed result.",
  ["Follow a delivery","A parcel goes by van with probability 0.7 and by bike otherwise. The respective chances of arriving early are 0.4 and 0.6. Early arrival has chance ~0.7(0.4)+0.3(0.6)=0.46~."]);
ask("Select a table row","A log lists 48 on-time and 12 late trips on route A, and 10 on-time and 30 late trips on route B. For a random trip given route B, what is the chance of arriving on time? Y means on time.",
  "cpTable",[48,12,10,30,4,2],"1/4","Use row B only.",
  "There are 40 route B trips. Ten of those arrived on time.","This gives ~10/40=1/4~.");
const shuttle="A shuttle uses route R with probability ~3/5~, otherwise B. Its chance of arriving on time is ~4/5~ on R and ~1/4~ on B. Read the second R as on time and B as late. ";
ask("Complete two forks",shuttle+"Give the chances of being late given route R and given route B, in order.",
  "cpRoutes",[3,2,4,1,1,3,10,0],["1/5","3/4"],"Take the complement at each fork separately.",
  "On route R the late chance is ~1-4/5=1/5~.","On B the late chance is ~1-1/4=3/4~.","ordered");
ask("An on-time contribution",shuttle+"Find the probability of taking route R and arriving on time.",
  "cpRoutes",[3,2,4,1,1,3,1,0],"12/25","Use the first route and its own fork.",
  "Route R contributes the factor ~3/5~. Given this route, on time contributes ~4/5~.","The joint probability is ~12/25~.");
ask("Either route succeeds",shuttle+"Find the overall probability of arriving on time.",
  "cpRoutes",[3,2,4,1,1,3,5,0],"29/50","Include both routes with a final R.",
  "The two contributions are ~3/5\\times4/5=12/25~ and ~2/5\\times1/4=1/10~.","Adding gives ~24/50+5/50=29/50~.");
ask("Review an average",shuttle+"A learner averages the two on-time chances with equal weights. Why is this unreliable here?",
  "cpRoutes",[3,2,4,1,1,3,5,0],"The routes have different chances","Compare the proportions of trips using each route.",
  "A simple average assigns half the weight to each route.","Here R receives weight ~3/5~ and B receives ~2/5~. The weighted sum is required.",["The routes have different chances","The two routes overlap","An on-time chance must exceed one half"]);

section("Recover a hidden route",routes,6,[48,50,53],"When only the final result is known, divide the successful first-and-last path by the sum of all paths with that ending.",
  ["Reverse a tree","If the two paths ending in success have probabilities 0.18 and 0.12, success has probability 0.30. Given success, the first path accounts for ~0.18/0.30=0.6~."]);
const packing="A parcel uses line R with probability ~2/5~, otherwise line B. A green label is fitted with probability ~3/4~ on R and ~2/5~ on B. The second R means green and B means no green label. ";
ask("Compare green paths",packing+"Give the joint probabilities of R and green, then B and green.",
  "cpRoutes",[2,3,3,1,2,3,5,0],["3/10","6/25"],"Use a different second probability on each line.",
  "Line R contributes ~2/5\\times3/4=3/10~.","Line B contributes ~3/5\\times2/5=6/25~.","ordered");
ask("The label is green",packing+"Given a green label, find the chance that line B was used.",
  "cpRoutes",[2,3,3,1,2,3,4,3],"4/9","The green paths have weights 15 and 12 on a common denominator of 50.",
  "The chance of green is ~15/50+12/50=27/50~.","The B share is ~(12/50)/(27/50)=12/27=4/9~.");
ask("The label is missing",packing+"Given no green label, find the probability of line R.",
  "cpRoutes",[2,3,3,1,2,3,2,4],"5/23","Use the two paths ending B.",
  "The weights are ~2/5\\times1/4=5/50~ and ~3/5\\times3/5=18/50~.","Line R supplies ~5/(5+18)=5/23~ of the unlabelled parcels.");
const locker="A key is chosen uniformly from 1 red and 3 blue keys. It opens a randomly selected locker with probability ~2/3~ if red and ~1/6~ if blue. Read the second R as opens and B as fails. ";
ask("The rarer key",locker+"What is the probability of choosing the red key and opening the locker?",
  "cpRoutes",[1,3,2,1,1,5,1,0],"1/6","Begin with the one red key in four.",
  "The red choice has chance ~1/4~, then opening has chance ~2/3~.","Their product is ~2/12=1/6~.");
ask("Overall success",locker+"Find the chance that the locker opens.",
  "cpRoutes",[1,3,2,1,1,5,5,0],"7/24","Add the blue success path.",
  "The red path contributes ~1/6~ and the blue path contributes ~3/4\\times1/6=1/8~.","The total is ~4/24+3/24=7/24~.");
ask("An open locker",locker+"Given that the locker opens, find the probability that the red key was chosen.",
  "cpRoutes",[1,3,2,1,1,5,1,3],"4/7","The successful paths have weights 4 and 3 on a denominator of 24.",
  "An opening has probability ~7/24~. A red opening has probability ~4/24~.","The conditional probability is ~(4/24)/(7/24)=4/7~.");

section("Exit check",routes,5,[54,55,56],"Name the condition, identify all allowed outcomes and justify each numerator and denominator.");
ask("Exit · the correct column","A box holds 18 large cards, 7 of them glossy, and 12 small cards, 8 of them glossy. Given a uniformly chosen glossy card, find the chance it is large. Row A is large and Y is glossy.",
  "cpTable",[7,11,8,4,0,0],"7/15","Use the glossy column.",
  "There are ~7+8=15~ glossy cards.","Seven are large. The conditional probability is ~7/15~.");
ask("Exit · at least one","From a bag of 4 red and 3 blue tiles draw two at random without replacement. Given at least one blue, find the probability that both are blue.",
  "cpDraw",[4,3,0,0],"1/5","Exclude the 12 ordered red pairs from the 42 possible pairs.",
  "There are ~42-12=30~ pairs containing a blue.","The 6 BB pairs give ~6/30=1/5~.");
ask("Exit · identify the bag","Choose bag R or B with equal chances. R holds 3 red and 1 blue bead. B holds 2 red and 3 blue beads. A random bead from the chosen bag is red. Find the chance it came from bag R.",
  "cpRoutes",[1,1,3,1,2,3,0,0],"15/23","Form both joint probabilities ending red.",
  "The two red paths have weights ~1/2\\times3/4=15/40~ and ~1/2\\times2/5=8/40~.","The share from R is ~15/(15+8)=15/23~.");

export const conditionalProbabilityDeck=assemble(course[133],groups,cards,{model:"cpDraw",seed:[3,2,1,1]},{
  hook:"You know that the first tile is red. Would the chance of two reds be the same if you knew only that at least one tile was red?",
  objective:"Use tables, Venn diagrams and weighted trees to calculate conditional probabilities, including draws without replacement and a condition on the final result.",
  success:"I can distinguish a branch from a complete path, identify the allowed outcomes and reverse a condition using their relative weights.",
  codes:"E8.4 · E8.3",
  homework:"Draw a tree for two draws from 4 red and 2 blue counters without replacement. Compare the chances of two reds given first red, last red and at least one red. Explain any equalities using ordered pairs.",
  examples,notes:[
    ["Extended","Read ~P(A\\mid B)~ as the probability of A given B. The event B determines which outcomes can still occur."],
    ["Uniform choices","Count the cases meeting both requirements, then divide by the count that meets the given condition."],
    ["Weighted outcomes","For ~P(B)>0~, use ~P(A\\mid B)=P(A\\cap B)/P(B)~. An impossible condition gives no defined conditional probability."],
    ["Without replacement","Update the total and the count for the colour just drawn. A branch is conditional on reaching its fork."],
    ["Reverse a tree","Keep every path with the known ending. Compare the joint probability for your target with the sum of all retained path probabilities."],
    ["Check your answer","A certain event within the allowed pool gives 1. A target with no possible path inside a non-empty pool gives 0."]
  ]
});
