import {advancedLessons} from "./public-advanced-lessons";
import type {S1SamplingPositionsModel} from "./public-s1-sampling-positions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1SamplingPositionsModel>();
const sample="s1MarkedSample",pair="s1PhysicalPairs",first="s1FirstMarked",last="s1LastMarked",given="s1GivenPosition";
const start=(...v:number[])=>[...v,0];


section("Count the feasible compositions",undefined,10,[1,2,4],
  "A uniform sample without replacement gives every physical subset of the chosen size the same chance. Suppose R objects are marked, B are unmarked and n are taken. Write ~\\binom{a}{b}~ for the number of ways to choose b of a. To get r marks, choose r of R and the other ~n-r~ of B. Divide the product by ~\\binom{R+B}{n}~. Check that both stocks suffice.",
  ["One mark in two draws","A tray has 2 marked and 3 plain tokens. A sample of two has ~\\binom52=10~ possible sets. There are ~2\\times3=6~ sets with one mark, giving ~3/5~. Adding the two ordered paths gives ~(2/5)(3/4)+(3/5)(2/4)=3/5~ as well."]);
ask("Check the support first","Three marked and two plain discs are available. Four are chosen uniformly without replacement. Let X count marked discs. Give the smallest and largest possible values of X.",
  sample,start(4,3,2),[2,3],"Check how many plain discs can be used.",
  "Even if both plain discs are selected, the remaining two places require marked discs. Thus the minimum is 2.",
  "At most three marked discs exist. Taking them and one plain disc gives the maximum 3.","ordered");
ask("A complete count row","Choose three uniformly from 3 marked and 4 plain tokens without replacement. Give the numbers of subsets with 0, 1, 2 and 3 marks, in order.",
  sample,start(3,3,4),[4,18,12,1],"For each count choose the marks and fill the other places from the plain stock.",
  "No marks gives ~\\binom43=4~. One mark gives ~3\\binom42=18~.",
  "Two marks give ~\\binom32\\times4=12~, and all three give one subset. The sum is ~35=\\binom73~.","ordered");
ask("A majority of marked objects","Select three uniformly without replacement from 3 marked and 4 plain tokens. Find the probability of a marked majority.",
  sample,start(3,3,4),"13/35","Include both two and three marked tokens.",
  "Two marks give ~\\binom32\\binom41=12~ possibilities. Three marks give one.",
  "There are ~\\binom73=35~ subsets, so the probability is ~13/35~.");
ask("The first two moments","A sample of three from 3 marked and 4 plain discs has marked-count weights 4, 18, 12, 1 for counts 0, 1, 2, 3. Give the mean and variance of this count.",
  sample,start(3,3,4),["9/7","24/49"],"The denominator is the sum of all four weights.",
  "The mean is ~(18+24+3)/35=9/7~. The second moment is ~(18+48+9)/35=15/7~.",
  "The variance is ~15/7-(9/7)^2=24/49~. The count lies between zero and three.","ordered");
ask("Sample almost everything","A random set of four discs is taken from three marked and two plain discs. Find the probability of exactly two marks, then the expected marked count.",
  sample,start(4,3,2),["3/5","12/5"],"Think about the one omitted disc.",
  "If a marked disc is omitted the sample has two marks. This occurs in three of five cases, giving ~3/5~.",
  "The other two cases have three marks. Thus ~E(X)=2(3/5)+3(2/5)=12/5~.","ordered");

section("Separate objects from printed values",undefined,11,[6,7,8,10],
  "Cards bearing the same number are still distinct physical objects. Give each a letter. List unordered pairs of letters, then apply the scoring rule. Merge pairs only when forming the distribution of the score. A pair of equal numbers is possible when different cards carry that number.",
  ["Two equal labels","Select two cards uniformly from A, B, C, D labelled 1, 1, 2, 4. The six sums are 2, 3, 5, 3, 5, 6 in the order AB, AC, AD, BC, BD, CD. The sum 3 has probability ~2/6=1/3~ and the sum 2 has probability ~1/6~."]);
ask("The repeated ones","Five cards A to E show 1, 1, 2, 3, 4 respectively. Select a pair uniformly without replacement. Give the number of possible physical pairs, then the probability that the sum is 2.",
  pair,start(1,0,0),[10,"1/10"],"The two ones can be chosen together.",
  "There are ~\\binom52=10~ physical pairs. Only AB has sum 2.",
  "Its probability is ~1/10~. The two cards with label 1 occupy different places.","ordered");
ask("Several routes to five","Choose two distinct cards uniformly from five cards marked 1, 1, 2, 3, 4. Find the probability of a sum of 5.",
  pair,start(4,0,0),"3/10","Include both a 1 with 4 and a 2 with 3.",
  "Either of the two ones can be paired with the 4. There is also the pair 2 and 3.",
  "These three pairs out of ten give ~3/10~.");
ask("Form the mean sum","Two cards are chosen uniformly without replacement from labels 1, 1, 2, 3, 4. The sum has counts 1, 2, 2, 3, 1, 1 at values 2 through 7. Find its expectation.",
  pair,start(8,0,0),"22/5","Each count is a weight out of ten.",
  "The ten sums total ~2+2(3)+2(4)+3(5)+6+7=44~.",
  "The expected sum is ~44/10=22/5~. Repeated sums contribute each time they occur.");
ask("Change from sum to gap","Two cards are selected uniformly from 1, 1, 2, 3, 4 without replacement. Let D be the absolute difference of their labels. Find ~P(D=1)~ and ~P(D=3)~.",
  pair,start(2,0,1),["2/5","1/5"],"The same physical pairs now carry a different score.",
  "A gap of 1 occurs twice for 1 and 2, once for 2 and 3, and once for 3 and 4. Thus ~P(D=1)=4/10=2/5~.",
  "A gap of 3 requires 1 and 4. There are two such pairs, giving ~2/10=1/5~.","ordered");
ask("Equal labels in two groups","Choose two uniformly from separate cards marked 0, 0, 2, 2, 5 without replacement. Give the chance of a sum of 2 and the chance of equal labels.",
  pair,start(2,1,0),["2/5","1/5"],"Distinguish both zeros and both twos.",
  "A zero and a two give the sum 2. There are ~2\\times2=4~ pairs, so the probability is ~4/10=2/5~.",
  "The zero pair and the two pair are the only ties. Their combined probability is ~2/10=1/5~.","ordered");

section("Stop on the first mark",undefined,10,[11,12,13,15],
  "Shuffle all the objects and think of the positions occupied by the marks. If T is the draw of the first mark, then T includes the successful draw. For ~T=t~, position t must be marked, all earlier positions are plain and all remaining marks must be placed after t. These later positions describe unseen objects.",
  ["Two marks among five positions","For 2 marked and 3 plain objects, the two marked positions form one of ten equally likely pairs. The first mark is at draw 2 in pairs (2, 3), (2, 4), (2, 5). Hence ~P(T=2)=3/10~. Equivalently one plain then one mark gives ~(3/5)(2/4)=3/10~."]);
ask("The last possible first mark","Draw uniformly without replacement from 2 marked and 4 plain tokens. Stop on the first mark. Give the earliest and latest possible stopping draws.",
  first,start(5,2,4),[1,5],"All plain tokens could be used before seeing a mark.",
  "A mark may be first, so the minimum is 1.",
  "At most four plain tokens precede it. Draw five must then be marked. The second mark is still in the bag.","ordered");
ask("Stop at three","Two of six counters are marked. Draw uniformly without replacement until the first mark. Find the probability of stopping at draw three.",
  first,start(3,2,4),"1/5","The first two draws are plain and the third is marked.",
  "The path probability is ~(4/6)(3/5)(2/4)=1/5~.",
  "Alternatively the first mark is fixed at 3 and the second may be at 4, 5 or 6. This gives ~3/15=1/5~.");
ask("Mean waiting time","Two marks occupy a uniformly random pair of positions among six. The first mark T has counts 5, 4, 3, 2, 1 for positions 1 through 5. Find the mean and variance of T.",
  first,start(2,2,4),["7/3","14/9"],"Use draw positions starting at one.",
  "The mean is ~(5+8+9+8+5)/15=7/3~. The second moment is ~(5+16+27+32+25)/15=7~.",
  "Subtract ~49/9~ from 7 to get variance ~14/9~.","ordered");
ask("Three marked counters","Three marks occupy uniformly chosen positions among seven. Let T be the first marked position. Give ~P(T=2)~ and ~P(T>2)~.",
  first,start(2,3,4),["2/7","2/7"],"Fix the first mark at two for the first event. For the second keep the first two positions clear.",
  "There are ~\\binom73=35~ sets. For the first mark at 2 choose the other two positions from 3 to 7, giving ~\\binom52=10~ sets.",
  "For a first mark after 2 place all three marks in those five positions. This gives ~\\binom53=10~ sets. Both probabilities are ~10/35=2/7~.","ordered");
ask("Draws or plain counters?","When drawing uniformly without replacement from 2 marked and 4 plain counters, the mean draw of the first mark is ~7/3~. What is the expected number of plain counters drawn before it?",
  first,start(3,2,4),"4/3","Remove the successful draw from every possible waiting time.",
  "If the first mark occurs on draw T, there were ~T-1~ plain draws.",
  "The mean of the new count is ~7/3-1=4/3~. It can be zero for a particular run.");

section("Stop on the last mark",undefined,10,[16,17,19],
  "If the last of R marks appears at position t, all ~R-1~ other marks must occur in the first ~t-1~ positions. Count those choices and divide by all possible marked-position sets. The earliest finish is R and the latest is the full population size. Reversing the order turns a first marked position into a last one.",
  ["A last mark at four","With 3 marks among 6 positions, the final mark is at 4 if the other two positions are chosen from 1, 2, 3. This gives ~\\binom32=3~ cases out of ~\\binom63=20~, so the chance is ~3/20~."]);
ask("When can collection end?","A shuffled row has 3 marked and 4 plain cards. Reveal cards until all marks have appeared. Give the smallest and largest possible values of the final draw L.",
  last,start(3,3,4),[3,7],"Every marked card must have appeared.",
  "The first three cards can all be marked. Finishing earlier than draw 3 is impossible.",
  "One mark may occupy the very last place, giving a latest finish at 7.","ordered");
ask("Complete collection at five","Three cards are marked among seven in a uniformly random order. Find the probability the final mark occurs at position five.",
  last,start(5,3,4),"6/35","Fix the fifth position, then choose the earlier two.",
  "The earlier marks can be in any two of the first four places. This gives ~\\binom42=6~ choices.",
  "All ~\\binom73=35~ marked-position sets are equally likely. The probability is ~6/35~.");
ask("Finish by five","In a random order of 3 marked and 4 plain objects, what is the probability that all marks have appeared by position five?",
  last,start(5,3,4),"2/7","This event includes finishing before the fifth draw.",
  "All three marked positions must be among the first five. There are ~\\binom53=10~ such sets.",
  "Divide by 35 to obtain ~2/7~. The exact finish counts 1, 3 and 6 at positions 3, 4 and 5 sum to 10.");
ask("Reverse the shuffled order","Two marked cards are placed uniformly among six positions. The first marked position has mean ~7/3~ and variance ~14/9~. Give the mean and variance of the last marked position.",
  last,start(6,2,4),["14/3","14/9"],"In a reversed row, position t becomes position seven minus t.",
  "Reversal preserves equally likely orders. The last marked position therefore has the same distribution as ~7-T~, with T the first marked position.",
  "Its mean is ~7-7/3=14/3~. Distances from the mean change sign, so their squares and the variance ~14/9~ stay the same.","ordered");
ask("No unnecessary final draws","A row has 2 marked and 4 plain objects in random order. Let L be the position of the last mark. Select all true statements.",
  last,start(4,2,4),"L cannot be 1.|There are three marked-position sets with L equal to 4.|The probability of L equal to 6 is 1/3.","For a last mark at position t there are t minus one choices for the first mark.",
  "Two marks require at least two positions. For L equal to 4 the first mark may be at 1, 2 or 3.",
  "For L equal to 6 there are five choices out of 15 pairs. The probability is ~1/3~. Once both marks appear, remaining objects do not need to be drawn.",
  ["L cannot be 1.","There are three marked-position sets with L equal to 4.","The probability of L equal to 6 is 1/3.","All six draws are always necessary."]);

section("Restrict and renormalise",undefined,12,[21,22,24,26],
  "For a stopping position T and a known event C, keep only positions satisfying C. Divide their original weights by the sum of the retained weights, provided it is positive. The resulting probabilities sum to one. Calculate the conditional mean and variance from this smaller table. Distinguish the original draw number from the additional wait.",
  ["Already past draw one","Two marks lie among five random positions. First-mark weights for 1 to 4 are 4, 3, 2, 1. Given the first draw was plain, retain 3, 2, 1 with total 6. The chance of stopping at 2 is ~3/6=1/2~. The conditional mean draw is ~(6+6+4)/6=8/3~."]);
ask("Keep the later stops","Two marks are placed uniformly among six positions. The first mark T has weights 5, 4, 3, 2, 1 at positions 1 to 5. Given ~T\\ge3~, give the retained total weight and ~P(T=3\\mid T\\ge3)~.",
  given,start(3,2,0),[6,"1/2"],"Only positions 3, 4 and 5 remain possible.",
  "Their weights are 3, 2 and 1, with total 6.",
  "The conditional probability of T equal to 3 is ~3/6=1/2~. The original denominator 15 no longer applies.","ordered");
ask("Mean draw and extra wait","In a random row of 2 marked and 4 plain counters the first two draws are known to be plain. Give the expected draw number of the first mark and the expected number of additional draws needed.",
  given,start(3,2,0),["11/3","5/3"],"Positions 3, 4, 5 have remaining weights 3, 2, 1.",
  "The conditional mean position is ~(3(3)+4(2)+5(1))/6=22/6=11/3~.",
  "Two draws have already occurred. The expected additional wait is ~11/3-2=5/3~ draws, including the mark.","ordered");
ask("Conditional spread","A first mark has conditional probabilities ~3/6,2/6,1/6~ at positions 3, 4 and 5. Find the second moment and variance of this conditional distribution.",
  given,start(3,2,0),[14,"5/9"],"Use the new denominator for both moments.",
  "The second moment is ~(9(3)+16(2)+25)/6=84/6=14~. The mean is ~(9+8+5)/6=11/3~.",
  "Thus the variance is ~14-121/9=5/9~.","ordered");
ask("A stop no later than three","Two marks occupy a uniformly chosen pair among six positions. Given that the first mark occurs by position three, find its conditional mean position.",
  given,start(3,2,1),"11/6","Keep the early weights 5, 4 and 3.",
  "For the first mark at 1, 2 or 3, the other mark can be later in 5, 4 or 3 ways. The new total is 12.",
  "The mean is ~(1(5)+2(4)+3(3))/12=22/12=11/6~.");
ask("Only two positions remain","Two marks are placed uniformly among six positions. The first is known to occur at 2 or 3. Find the probability it occurs at 3, then the conditional mean position.",
  given,start(2,2,2),["3/7","17/7"],"Two possible positions do not imply equal weights.",
  "A first mark at 2 permits four later places for the other mark. A first mark at 3 permits three. Thus the probability at 3 is ~3/7~.",
  "Use the weights to get the mean ~(2(4)+3(3))/7=17/7~.","ordered");
ask("A new stock after one miss","Three of seven objects are marked. Draw without replacement in random order. The first object is plain. Find the probability that the first mark is on draw two and the expected original draw number of the first mark.",
  given,start(2,3,0),["1/2","11/4"],"Find the remaining stock. Keep the original position labels for the mean.",
  "There are three marked among six remaining, giving ~3/6=1/2~ for a mark next. There are ~\\binom63=20~ possible position sets.",
  "First marks at 2, 3, 4 and 5 have weights 10, 6, 3 and 1. The mean is ~(20+18+12+5)/20=11/4~.","ordered");
ask("One possible stopping draw","Draw in random order from 2 marked and 4 plain counters. Given no mark among the first four, find the expected draw of the first mark and its conditional variance.",
  given,start(5,2,0),[5,0],"All four plain counters have already appeared.",
  "Both remaining counters are marked. The first mark must arrive at draw 5, giving mean 5.",
  "Every conditional outcome has the same value, so the variance is ~5^2-5^2=0~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Describe what X counts and write its feasible values. Count equally likely physical selections or marked-position sets. Check that the weights total the correct denominator. If an observation excludes some values, rebuild the distribution before calculating any conditional moment.",
  ["A final mark by a deadline","Two marked positions are chosen uniformly among six. Given the last mark is at most 4, both marks must be among the first four positions. That leaves six pairs. Three of these end at 4, so the conditional probability is ~3/6=1/2~."]);
ask("A compulsory mark","Choose four uniformly from 4 marked and 3 plain tokens without replacement. Give the probability of exactly one marked token and the expected number of marks.",
  sample,start(4,4,3),["4/35","16/7"],"The plain stock rules out zero marks.",
  "The counts at 1, 2, 3, 4 marks are ~4,18,12,1~, found by choosing each type separately. The total is ~\\binom74=35~, so one mark has probability ~4/35~.",
  "The mean is ~(4+36+36+4)/35=80/35=16/7~.","ordered");
ask("Two sets of matching labels","Five separate cards have labels 1, 2, 2, 3, 3. Two are chosen uniformly without replacement. Give the probability their absolute gap is zero and the mean absolute gap.",
  pair,start(5,2,1),["1/5",1],"Count ten physical pairs. There is one equal pair of twos and one of threes.",
  "Two equal pairs give ~2/10=1/5~ for zero. The two 1-and-3 pairs have gap 2, leaving six pairs with gap 1.",
  "The mean is ~(0(2)+1(6)+2(2))/10=1~.","ordered");
ask("The first mark is in a short interval","Three objects are marked among seven in random order. The first mark appears at position 3 or 4. Give its conditional mean position and variance.",
  given,start(3,3,2),["10/3","2/9"],"Choose two later marked positions for each possible first mark.",
  "The weights are ~\\binom42=6~ at 3 and ~\\binom32=3~ at 4. Divide by 9 to get the mean ~(18+12)/9=10/3~.",
  "The second moment is ~(54+48)/9=34/3~. The variance is ~34/3-100/9=2/9~.","ordered");

export const s1SamplingPositionsDeck=assemble(advancedLessons.find(l=>l.id==="s1SamplingPositions")!,groups,cards,{model:first,seed:start(1,2,4)},{
  hook:"Two marks are hidden among six cards. Why can the first mark never wait until card six, while the last mark can?",
  objective:"Construct exact distributions for samples and stopping positions, including conditional distributions and their moments.",
  success:"I can identify feasible counts, distinguish physical cards, stop at the correct draw and recompute a conditional mean and variance.",
  codes:"9709 S1 · 5.4 Discrete random variables · Sampling and stopping",
  homework:"Choose three uniformly from four marked and four plain counters. Find the probability of two marks. For a random order of two marked and four plain counters find the probability the last mark is at position four. Given the first mark is at position two or three, calculate the variance of its position.",
  examples,notes:[
    ["Samples","Choose the marked and unmarked sets separately."],
    ["Labels","Distinct physical objects can share a label."],
    ["First mark","Count possible positions of the remaining marks after the first."],
    ["Last mark","Every other mark comes earlier."],
    ["Conditions","Divide the surviving weights by their new total before finding moments."]
  ]
});
