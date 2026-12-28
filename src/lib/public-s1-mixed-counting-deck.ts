import {advancedLessons} from "./public-advanced-lessons";
import type {S1MixedCountingModel} from "./public-s1-mixed-counting-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1MixedCountingModel>();
const programme="s1NamedProgramme",tiles="s1TileWeights",row="s1ConditionRow",pairs="s1CompletePairs",marked="s1MarkedPair";
const start=(...v:number[])=>[...v,0];


section("Choose and arrange in cases",undefined,10,[1,2,3],
  "When a selected item has a special rule, its presence can change the number of legal orders. Split into programmes containing that item and programmes omitting it. In the first case choose its position, then fill the other places from the remaining items. Use ~{}^nP_r~ for an ordered choice without repetition.",
  ["A visiting musician","Five soloists are available for two different slots. If the visitor performs, she must open. Without her there are ~4(3)=12~ programmes. With her there are four possible second performers. The total is 16."]);
ask("Open if selected","Choose and order three of six distinct talks, without repetition. Talk A must open if chosen. Give the numbers of programmes without A and with A, in that order.",
  programme,start(3,6,0),[60,20],"In the first case choose three of the other five in order. In the second case fill only the two later places.",
  "Omitting A gives ~5(4)(3)=60~ programmes.",
  "Including A fixes the first position. The other two talks can be placed in ~5(4)=20~ ways.","ordered");
ask("Either end of a programme","Four of seven different acts perform in order. Act A, if included, must open or close. Count the valid programmes.",
  programme,start(4,7,1),600,"The programmes omitting A need a separate count.",
  "There are ~{}^6P_4=360~ programmes without A.",
  "With A there are two end positions and ~{}^6P_3=120~ ways to fill the others. The total is ~360+2(120)=600~.");
ask("Choose uniformly among valid programmes","Four different acts from seven perform in order. A may appear only at an end. One valid programme is chosen uniformly. What is the probability that A appears?",
  programme,start(4,7,1),"2/5","Compare the valid programmes with A against all programmes satisfying the rule.",
  "With A the count is ~2(6)(5)(4)=240~. Without A it is ~6(5)(4)(3)=360~.",
  "The required probability is ~240/(240+360)=2/5~. Unrestricted programmes would give a different denominator.");
ask("One person may not open","Three of six different speakers give talks in order. A cannot open but may be omitted. How many programmes are allowed?",
  programme,start(3,6,2),100,"Subtract the programmes with A first from the unrestricted count.",
  "The unrestricted count is ~6(5)(4)=120~. Fixing A first leaves ~5(4)=20~ programmes.",
  "The allowed count is 100. It also splits into 60 programmes without A and 40 with A later.");
ask("Identify the unequal factor","Four of seven different talks are selected and put in order. A must be at an end if selected. Give the number of allowed orders of one fixed selection without A and of one fixed selection with A, in order.",
  programme,start(4,7,1),[24,12],"Hold each chosen set of four still. Only count its orders.",
  "Without A, all ~4!=24~ orders of the chosen talks are allowed.",
  "With A, choose one of two ends and arrange the other three talks in ~3!~ ways. There are 12 orders, so a single common factor would be wrong.","ordered");

section("Choose the random experiment",undefined,10,[6,7,9,10],
  "A fair draw of two physical tiles makes every two-tile subset equally likely. Different subsets can show the same pair of letters. Count the physical ways to make each visible pattern. A different experiment writes each possible pattern on one card and chooses a card uniformly. This second sample space gives equal weight to patterns.",
  ["Weights of colours","Four beads are red, red, blue and gold. A fair draw of two beads has six outcomes. Red with blue occurs twice and two reds occur once. Choosing uniformly from the four possible colour patterns instead gives each probability ~1/4~."]);
ask("Count the physical pairs","A bag has three A tiles, two B tiles and one C tile. Individual tiles are distinct. How many unordered physical pairs show AA and how many show AB? Give the counts in order.",
  tiles,start(1,3,2),[3,6],"An equal-letter pair uses two members of the same category.",
  "AA can occur in ~\\binom32=3~ ways.",
  "For AB, choose one of three As and one of two Bs, giving ~3(2)=6~ physical pairs.","ordered");
ask("Two ways to randomise","A bag contains three As, two Bs and one C. Give the probability of AB for a uniform draw of two physical tiles without replacement, then for a uniform choice among possible unordered letter patterns.",
  tiles,start(1,3,2),["2/5","1/5"],"List the possible patterns and count the physical pairs separately.",
  "The physical sample has ~\\binom62=15~ outcomes. Six give AB, so its probability is ~6/15=2/5~.",
  "The possible patterns are AA, AB, AC, BB and BC. A uniform choice among those five gives AB probability ~1/5~.","ordered");
ask("Compare AA and AC","Two individual tiles are drawn uniformly without replacement from three As, two Bs and one C. Which statement is correct?",
  tiles,start(2,3,2),"AA and AC are equally likely.","Use physical pair counts for both patterns.",
  "There are ~\\binom32=3~ AA pairs and ~3(1)=3~ AC pairs.",
  "Both probabilities are ~3/15=1/5~. The repeated letter does not force a smaller probability here.",
  ["AA is twice as likely as AC.","AC is twice as likely as AA.","AA and AC are equally likely.","AC cannot be drawn."]);
ask("Remove a possible pattern","A bag now contains four As, one B and one C. Give the number of possible unordered letter pairs and the probability of AA in a uniform draw of two physical tiles without replacement.",
  tiles,start(0,4,1),[4,"2/5"],"A single tile cannot be drawn twice.",
  "The possible pairs are AA, AB, AC and BC. Both BB and CC are impossible.",
  "There are ~\\binom42=6~ physical AA pairs among ~\\binom62=15~ pairs. The probability is ~6/15=2/5~.","ordered");
ask("Different letters","Two physical tiles are chosen uniformly without replacement from three As, two Bs and one C. Find the probability of two different letters.",
  tiles,start(5,3,2),"11/15","Use the complement of two equal letters.",
  "Among 15 equally likely pairs, AA occurs in three ways and BB in one. CC is impossible.",
  "The remaining 11 pairs show different letters. Their probability is ~11/15~.");

section("Restrict the rows before dividing",undefined,10,[11,12,13,15],
  "For equally likely outcomes and information H with positive probability, use ~P(E\\mid H)=N(E\\cap H)/N(H)~. Count only outcomes satisfying H in the denominator. Keep the same units in both counts. For shared adjacency events, B can be beside both A and C only in the block ABC or CBA.",
  ["Restrict the end seats","Four people stand in a uniformly random line. Given that A is at an end, there are ~2(3!)=12~ possible rows. B can be beside A in ~2(2!)=4~ of them, so the conditional probability is ~4/12=1/3~."]);
ask("Count the overlap first","Seven different people include A, B and C. Count lines in which B is next to both A and C, then lines in which B is next to at least one of them.",
  row,start(5,7,0),[240,2640],"Treat the two-person blocks separately and look at how they overlap.",
  "The shared triples ABC and CBA give ~2(5!)=240~ lines. Either individual adjacency has ~2(6!)=1440~ lines.",
  "The union is ~1440+1440-240=2640~. Subtract one copy of the shared lines.","ordered");
ask("Given a named neighbour","Seven people including A, B and C stand in a uniformly random line. Given B is beside at least one of A and C, find the probability that B is beside exactly one of them.",
  row,start(4,7,1),"10/11","Inside the given event, the only failure is adjacency to both.",
  "The two separate adjacency counts are 1440 each. The shared triples give 240, so the given event contains ~2880-240=2640~ lines.",
  "Exactly one occurs in ~2640-240=2400~ lines. The conditional probability is ~2400/2640=10/11~.");
ask("Given a particular neighbour","Seven people including A, B and C stand in a uniformly random line. Given that A is next to B, find the probability that C is also next to B.",
  row,start(3,7,2),"1/6","The information specifies a particular pair, so use that pair count.",
  "There are ~2(6!)=1440~ lines with A beside B. To include C beside B as well, use ABC or CBA as a block.",
  "The favourable count is ~2(5!)=240~. The probability is ~240/1440=1/6~.");
ask("Without extra information","Six people including A, B and C are lined up uniformly at random. Find the probability that B has exactly one of A and C as a neighbour.",
  row,start(4,6,0),"8/15","The denominator now includes every row.",
  "Each adjacency event contains ~2(5!)=240~ rows. Both occur in ~2(4!)=48~ rows.",
  "Exactly one occurs in ~2(240-48)=384~ rows out of ~6!=720~. The result is ~8/15~.");
ask("Exclude the triple","Six people including A, B and C stand in a uniformly random line. Given B is not adjacent to both A and C at once, find the probability that B is adjacent to neither.",
  row,start(0,6,3),"3/7","The condition permits exactly one as well as neither.",
  "Remove the ~2(4!)=48~ shared triples from 720 rows. This leaves 672 eligible rows.",
  "Neither occurs in ~720-2(240)+48=288~ rows. The conditional probability is ~288/672=3/7~.");

section("Select complete pairs and singles",undefined,11,[16,17,18],
  "Suppose p disjoint pairs of distinct people are available. To select r people including exactly j complete pairs, choose those j pairs first. The ~s=r-2j~ singles must come from different unused pairs. This gives ~\\binom pj\\binom{p-j}s2^s~ groups when the numbers are feasible.",
  ["Three people from four pairs","With exactly one complete pair there are four choices of that pair and six choices of a single person, giving 24 groups. With no complete pair there are ~\\binom43 2^3=32~ groups. The sum is ~56=\\binom83~."]);
ask("Exactly one pair","Five disjoint pairs of people enter a draw. How many four-person groups contain exactly one complete pair?",
  pairs,start(1,5,4),120,"Choose the two singles from different pairs.",
  "Choose the complete pair in five ways and the two other pair labels in ~\\binom42=6~ ways.",
  "Each single has two possible identities. The product is ~5(6)(2^2)=120~.");
ask("Diagnose the surplus","To select four people from five disjoint pairs with exactly one complete pair, a student calculates ~5\\binom82=140~. By how many constructions does this exceed the correct answer?",
  pairs,start(1,5,4),20,"Find the forbidden second choice after a complete pair has been marked.",
  "For each of the five choices of a complete pair, four of the remaining two-person choices complete a second pair.",
  "The method includes ~5(4)=20~ invalid constructions. Removing those gives 120. A group containing two pairs has been generated in two different ways.");
ask("All three possible counts","From six disjoint pairs choose five people. Give the numbers of groups containing zero, one and two complete pairs, in that order.",
  pairs,start(1,6,5),[192,480,120],"Use five, three and one single representatives respectively.",
  "No pair gives ~\\binom65 2^5=192~. One pair gives ~6\\binom53 2^3=480~.",
  "Two pairs give ~\\binom62(4)(2)=120~. Their sum ~192+480+120=792~ equals ~\\binom{12}5~.","ordered");
ask("A forced pairing","Five people are chosen uniformly from three disjoint pairs. What is the probability of exactly two complete pairs?",
  pairs,start(2,3,5),1,"Think of the one person omitted.",
  "Removing any single person from the six breaks one pair and leaves two complete.",
  "All six groups qualify. The probability is ~6/6=1~.");
ask("One representative per pair","Five people are selected uniformly from five disjoint pairs. What is the probability that no complete pair appears?",
  pairs,start(0,5,5),"8/63","All five pair labels must be represented once.",
  "Choosing one of each pair gives ~2^5=32~ groups.",
  "There are ~\\binom{10}5=252~ equally likely groups. The probability is ~32/252=8/63~.");

section("Follow a designated pair",undefined,12,[21,22,24,26],
  "Distinguish a specific pair A and B from an unspecified complete pair. In a four-person selection classify groups by the number chosen from A and B and by the number of complete pairs in the whole group. Apply the given information before summing the favourable cells.",
  ["One pair among three","Choose three people uniformly from three pairs, given that a complete pair is selected. There are ~3(4)=12~ possible groups. Four contain both members of the designated pair. The probability is ~4/12=1/3~."]);
ask("A specific pair","Four people are selected uniformly from five disjoint pairs, one of which is A and B. Find the probability that A and B are both selected.",
  marked,start(0,5,2),"2/15","Fix A and B, then choose any two of the other eight.",
  "There are ~\\binom82=28~ groups containing A and B. This includes groups with a second complete pair.",
  "The unrestricted count is ~\\binom{10}4=210~. The probability is ~28/210=2/15~.");
ask("Given a named member is present","Four people are selected uniformly from five disjoint pairs including the pair A and B. Given at least one of A and B is present, find the probability that both are present.",
  marked,start(1,5,2),"1/5","Remove the groups with neither named person.",
  "There are ~210-\\binom84=210-70=140~ groups meeting the condition.",
  "Of these, ~\\binom82=28~ contain both A and B. The conditional probability is ~28/140=1/5~.");
ask("Given some pair is present","Four people are selected uniformly from five disjoint pairs. Given that at least one complete pair is selected, find the probability that the designated pair A and B is complete.",
  marked,start(2,5,2),"14/65","Exclude those groups made of four singles from different pairs.",
  "There are ~\\binom54 2^4=80~ groups with no complete pair. The condition leaves ~210-80=130~ groups.",
  "All 28 groups containing A and B qualify, whether or not another pair is complete. The answer is ~28/130=14/65~.");
ask("Given exactly one complete pair","Choose four people uniformly from five disjoint pairs including A and B as one pair. Given exactly one complete pair is selected, find the probability that this pair is A and B.",
  marked,start(3,5,2),"1/5","The two other people must be singles from different pairs.",
  "For A and B as the unique complete pair there are ~\\binom42 2^2=24~ groups.",
  "Each of the five pair labels gives these same 24 possibilities. The result is ~24/120=1/5~.");
ask("Only one of the marked people","Choose four people uniformly from five disjoint pairs. A and B form one pair. Given the group contains exactly one complete pair, find the probability that exactly one of A and B appears.",
  marked,start(3,5,1),"2/5","The complete pair must come from the other four pairs.",
  "Choose A or B in two ways and one other complete pair in four ways. Six people remain eligible for the final single. This gives ~2(4)(6)=48~ groups.",
  "Exactly one complete pair occurs in ~5\\binom42 2^2=120~ groups. The probability is ~48/120=2/5~.");
ask("No complete pair","Choose four people uniformly from five disjoint pairs including the pair A and B. Given no complete pair is selected, find the probability that neither A nor B is selected.",
  marked,start(4,5,0),"1/5","The four singles occupy four different pair labels.",
  "There are ~\\binom54 2^4=80~ eligible groups.",
  "Omitting the marked pair forces all four other pair labels, giving ~2^4=16~ groups. The probability is ~16/80=1/5~.");
ask("A conditional impossibility","Four people are selected uniformly from four disjoint pairs including the pair A and B. Given that no complete pair appears, what is the probability that both A and B are absent?",
  marked,start(4,4,0),0,"Count the number of different pair labels required.",
  "Four singles need all four pair labels. The information is possible because there are ~2^4=16~ such groups.",
  "Every eligible group contains A or B. The required probability is ~0/16=0~.");

section("Check the sample space",undefined,7,[28,29,30],
  "Before forming a ratio, say what one outcome is and why the outcomes are equally likely. Check whether a restriction changes the number of orders available or the denominator. For an exactly condition, test a case that has more than the requested number.",
  ["Given an opening choice","Three acts are ordered from five distinct acts. If A opens, only ~4(3)=12~ programmes remain. Of these, three contain B in the last place, because only the middle place is free. The conditional probability is ~3/12=1/4~."]);
ask("A compulsory end position","Choose and order three of seven distinct talks. Talk A must be included and appear at one end. How many programmes qualify?",
  programme,start(3,7,3),60,"Omitting A is no longer permitted.",
  "Choose one of the two ends for A. The other two places have six choices and then five.",
  "The count is ~2(6)(5)=60~ with no extra case for programmes omitting A.");
ask("Two experiments with four tiles","A bag contains two As, one B and one C. Give the probability of different letters for a uniform draw of two physical tiles without replacement, then for a uniform choice among possible unordered letter patterns.",
  tiles,start(5,2,1),["5/6","3/4"],"Check whether every possible letter pattern has the same physical weight.",
  "There are six physical pairs. Only the single AA pair has matching letters, so the probability is ~5/6~.",
  "The visible patterns are AA, AB, AC and BC. Three of the four have different letters, giving ~3/4~ under the second experiment.","ordered");
ask("A larger paired group","Choose four people uniformly from six disjoint pairs. Given at least one complete pair appears, find the probability that a designated pair A and B is complete.",
  marked,start(2,6,2),"3/17","Use the complement for the denominator and fix A and B for the numerator.",
  "The eligible count is ~\\binom{12}4-\\binom64 2^4=495-240=255~.",
  "Every group containing A and B is eligible. Choose the two remaining people in ~\\binom{10}2=45~ ways. The probability is ~45/255=3/17~.");

export const s1MixedCountingDeck=assemble(advancedLessons.find(l=>l.id==="s1MixedCounting")!,groups,cards,{model:tiles,seed:start(1,3,2)},{
  hook:"Two fair ways of choosing a letter pattern give different probabilities for AB. What does each experiment choose uniformly?",
  objective:"Count selections with position rules and calculate conditional probabilities from consistent sets of equally likely outcomes.",
  success:"I can weight visible patterns, remove shared arrangements correctly and count complete pairs without creating an extra one.",
  codes:"9709 S1 · 5.2 Permutations and combinations · Counting probabilities",
  homework:"Choose and order three of eight different acts with A allowed only in the opening place if selected. Draw two tiles uniformly without replacement from four As, two Bs and one C and find the probability of AB. Choose four people uniformly from six pairs and find the probability of exactly one complete pair given that there is at least one.",
  examples,notes:[
    ["Selection","Split cases when the chosen members change the number of orders."],
    ["Weights","Equal physical probabilities can lead to unequal pattern probabilities."],
    ["Condition","Count only outcomes allowed by the given information."],
    ["Singles","Choose different unused pair labels and then one person from each."],
    ["Marked pair","A named pair is one specific event. Some complete pair allows any pair label."]
  ]
});
