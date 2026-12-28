import {advancedLessons} from "./public-advanced-lessons";
import type {S1FiniteExperimentsModel} from "./public-s1-finite-experiments-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1FiniteExperimentsModel>();
const sum="s1SumMass",gap="s1GapMass",extreme="s1ExtremeMass",labels="s1LabelProduct",count="s1UnequalCount";
const start=(...v:number[])=>[...v,0];


section("Collect equal sums",undefined,10,[1,2,4],
  "Represent two independent uniform choices by an ordered grid. Write the result of the experiment in every cell. When the cells are equally likely, count the cells giving each result and divide by the total. Include all distinct results. A flat grid of elementary probabilities can produce an uneven distribution of values.",
  ["Different spinner sizes","Spin independently on equal sectors numbered 1, 2 and 1, 2, 3. The sums in the first row are 2, 3, 4. The second row gives 3, 4, 5. Thus the probabilities for 2 to 5 are ~1/6,2/6,2/6,1/6~. The two middle totals tie for the largest probability."]);
ask("A rectangular grid","Two independent fair spinners are numbered 1 to 3 and 1 to 4. Let X be their sum. Give the number of ordered outcomes, then the number of possible values of X.",
  sum,start(4,3,4),[12,6],"Separate cells from distinct totals.",
  "There are ~3\\times4=12~ equally likely cells. The smallest sum is 2 and the largest is 7.",
  "Each integer from 2 through 7 occurs. There are ~7-2+1=6~ values.","ordered");
ask("Finish the distribution","Independent fair spinners numbered 1 to 3 and 1 to 4 give a sum X. Enter the cell counts for sums 3, 4 and 5 in that order.",
  sum,start(5,3,4),[2,3,3],"Each possible first value fixes the required second one.",
  "The rows are 2, 3, 4, 5 and 3, 4, 5, 6 and 4, 5, 6, 7. The sum 3 appears twice.",
  "The sums 4 and 5 each appear three times. The full count row for sums 2 through 7 is ~1,2,3,3,2,1~.","ordered");
ask("A central range","Independent fair spinners numbered 1 to 3 and 1 to 4 are spun. For their sum X, find ~P(3<X\\le6)~.",
  sum,start(6,3,4),"2/3","Read the event before selecting diagonals.",
  "The included sums are 4, 5 and 6, with 3, 3 and 2 cells respectively.",
  "There are 12 cells, so the probability is ~(3+3+2)/12=2/3~.");
ask("Two peaks","For the sum of two independent fair spinners numbered 1 to 3 and 1 to 4, select every most likely sum.",
  sum,start(4,3,4),"4|5","Look for all longest diagonals.",
  "For sums 2 to 7 the counts are 1, 2, 3, 3, 2 and 1. A single sum can use each row at most once.",
  "The maximum count is three, attained at both 4 and 5. Each has probability ~3/12=1/4~.",["3","4","5","6"]);
ask("A mean between two peaks","The sums 2 to 7 from two independent spinners have respective probabilities proportional to 1, 2, 3, 3, 2, 1. Find the mean sum.",
  sum,start(5,3,4),"9/2","Pair equally weighted scores from opposite ends.",
  "The total weight is 12. Pair 2 with 7, 3 with 6 and 4 with 5. Each pair adds to 9.",
  "The weighted sum is ~9(1+2+3)=54~. Thus ~E(X)=54/12=9/2~.");

section("Fold signed differences",undefined,11,[6,7,8,10],
  "For independent fair scores A and B the signed difference ~D=A-B~ may be negative. The absolute difference ~X=|A-B|~ combines the outcomes for ~d~ and ~-d~ when ~d>0~. A tie belongs only to zero. Count that diagonal once.",
  ["A gap of one","Each of two independent fair spinners shows 1 to 3. The ordered pairs (2, 1) and (3, 2) give signed difference 1. Their reverses give −1. The probability of an absolute gap of one is ~4/9~, while the probability of zero is ~3/9~."]);
ask("Keep the sign","Two independent fair scores A and B each range from 1 to 4. For ~D=A-B~, give ~P(D=2)~ and ~P(D=-2)~.",
  gap,start(2,4,1),["1/8","1/8"],"Use ordered pairs, with A first.",
  "The pairs (3, 1) and (4, 2) give 2. The reverses (1, 3) and (2, 4) give −2.",
  "Each event has two outcomes among 16, so both probabilities are ~2/16=1/8~.","ordered");
ask("Fold around zero","Two independent fair scores each range from 1 to 4. For their absolute difference X, give ~P(X=0)~ and ~P(X=1)~.",
  gap,start(1,4,0),["1/4","3/8"],"The diagonal has no separate reflection.",
  "The four equal-score pairs give zero, so ~P(X=0)=4/16=1/4~.",
  "Three pairs lie one place above the diagonal and three below it. Thus ~P(X=1)=6/16=3/8~.","ordered");
ask("Mean absolute gap","Two independent uniform scores run from 1 to 4. Their absolute difference X has counts 4, 6, 4, 2 for values 0, 1, 2, 3. Find ~E(X)~.",
  gap,start(3,4,0),"5/4","Include the ties in the denominator.",
  "The weighted sum of the gaps is ~0(4)+1(6)+2(4)+3(2)=20~.",
  "The counts total 16. Divide to obtain ~20/16=5/4~.");
ask("Spread of the gap","The absolute difference of two independent fair scores from 1 to 4 has probabilities ~4/16,6/16,4/16,2/16~ for 0 to 3. Give the second moment and variance.",
  gap,start(2,4,0),["5/2","15/16"],"Square each gap before weighting it.",
  "The second moment is ~(6+4(4)+9(2))/16=40/16=5/2~. The mean is ~(6+8+6)/16=5/4~.",
  "Subtract the square of the mean, giving ~5/2-25/16=15/16~.","ordered");
ask("What survives folding?","Let ~D=A-B~ and ~X=|D|~ for two independent uniform scores on 1 to 4. Select all true statements.",
  gap,start(1,4,1),"The signed mean is zero.|The second moments are equal.|The absolute mean is positive.","Reflect every ordered pair, then compare squares.",
  "Reversing a pair negates D and preserves probability. The signed mean is zero. Some gaps are non-zero, so the mean absolute gap is positive.",
  "Every outcome has ~D^2=X^2~, giving equal second moments. The means have different squares, so the variances differ.",
  ["The signed mean is zero.","The second moments are equal.","The absolute mean is positive.","The variances are equal."]);

section("Build distributions of extremes",undefined,10,[11,12,13,15],
  "For a maximum to be at most a threshold, both scores must be at most that threshold. For a minimum to be at least a threshold, both must be at least that threshold. Subtract neighbouring cumulative probabilities to isolate one value. Check the resulting table using the grid.",
  ["A maximum of two","Two independent fair spinners each show 1 to 3. Both scores are at most 2 in four cells, but only one cell has both at most 1. The maximum equals 2 in ~4-1=3~ cells, with probability ~1/3~."]);
ask("A maximum threshold","Two independent uniform scores take values 1 to 4. Let M be their maximum. Give ~P(M\\le3)~ and ~P(M=3)~.",
  extreme,start(3,4,1),["9/16","5/16"],"Count a square and remove the next smaller square.",
  "Both scores must be at most 3. The square has ~3^2=9~ cells among 16.",
  "Four of these have both values at most 2. Removing them gives ~P(M=3)=(9-4)/16=5/16~.","ordered");
ask("A minimum threshold","For two independent fair spinners each numbered 1 to 4 let L be the minimum. Give ~P(L\\ge2)~ and ~P(L=2)~.",
  extreme,start(2,4,0),["9/16","5/16"],"Count from the high end when working with the minimum.",
  "Both results must be in 2, 3, 4, giving ~9/16~ for a minimum of at least 2.",
  "If both are in 3, 4 the minimum exceeds 2. Remove these four cells to obtain ~5/16~.","ordered");
ask("The whole minimum row","Two independent fair scores range from 1 to 4. Give the four cell counts for minimum values 1, 2, 3 and 4, in order.",
  extreme,start(1,4,0),[7,5,3,1],"Start with the counts for the minimum being at least each value.",
  "There are ~16,9,4,1~ pairs with minimum at least 1, 2, 3, 4 respectively. None has minimum above 4.",
  "Subtract successive counts to obtain ~16-9=7~, ~9-4=5~, ~4-1=3~ and 1. Their sum is 16.","ordered");
ask("Two expected extremes","Two independent uniform scores range from 1 to 4. Give the expected minimum and the expected maximum in order.",
  extreme,start(4,4,1),["15/8","25/8"],"The two count rows are reflections of each other.",
  "For values 1 to 4 the minimum counts are 7, 5, 3, 1. Its mean is ~(7+10+9+4)/16=15/8~.",
  "The maximum counts are 1, 3, 5, 7. Its mean is ~(1+6+15+28)/16=25/8~. The means sum to 5.","ordered");
ask("A largest result of five","Two independent fair six-sided dice numbered 1 to 6 are rolled. Find the probability that their maximum is exactly 5.",
  extreme,start(5,6,1),"1/4","Subtract the event both dice are at most 4 from both at most 5.",
  "The two counts are ~5^2=25~ and ~4^2=16~ among 36 equally likely ordered results.",
  "Their difference gives ~9/36=1/4~. This counts (5, 5) only once.");

section("Retain repeated labels",undefined,10,[16,17,19],
  "A spinner may have several physical sectors showing one number. With equal sectors every sector is equally likely, even when the printed numbers have unequal probabilities. Label the rows and columns by physical sectors. Combine equal values of the product after evaluating every cell.",
  ["Two repeated ones","Independent equal-sector spinners show 1, 1, 2 and 0, 2. In six equally likely sector pairs the products are 0, 2, 0, 2, 0, 4. The distribution at 0, 2, 4 has weights 3, 2, 1 out of 6."]);
ask("A repeated factor","Two independent spinners have four equal sectors each, marked 0, 1, 1, 2 and 1, 1, 2, 3. Let X be the product. Find ~P(X=1)~.",
  labels,start(1,0,1),"1/4","Count all physical ways to get a one on both spinners.",
  "The first spinner has two sectors marked 1. The second also has two. They give ~2\\times2=4~ distinct sector pairs.",
  "There are 16 equally likely pairs. The probability is ~4/16=1/4~.");
ask("Two factorisations","Spin independently on equal sectors marked 0, 1, 1, 2 and 1, 1, 2, 3. Give the probability of product 2 and the probability of product 6.",
  labels,start(2,0,1),["1/4","1/16"],"For product 2 use both possible orders of the factors.",
  "A first 1 and second 2 give two pairs. A first 2 and second 1 give two more. Thus ~P(X=2)=4/16=1/4~.",
  "Only a first 2 and second 3 give product 6. Each label occurs once in its spinner, giving ~1/16~.","ordered");
ask("Avoid a double count at zero","Independent spinners have equal sectors marked 0, 1, 1, 2 and 0, 0, 1, 3. Find the probability their product is zero.",
  labels,start(0,0,2),"5/8","The product is non-zero exactly when both factors are non-zero.",
  "There are three non-zero sectors on the first spinner and two on the second. Thus six of the 16 sector pairs give non-zero products.",
  "The remaining ten give zero, with probability ~10/16=5/8~. A pair of zeros is counted once.");
ask("A product distribution","Two independent equal-sector spinners show 0, 1, 1, 2 and 1, 1, 2, 3. For their product X give the number of distinct values and then ~E(X)~.",
  labels,start(3,0,1),[6,"7/4"],"List the product values in order and attach their cell counts.",
  "Values ~0,1,2,3,4,6~ have counts ~4,4,4,2,1,1~. There are six values, with total count 16.",
  "The weighted sum is ~0+4+8+6+4+6=28~, giving ~E(X)=28/16=7/4~.","ordered");
ask("Same labels on both spinners","Two independent spinners each have equal sectors labelled 1, 1, 2, 3. What is the probability their product is at least 6?",
  labels,start(6,1,1),"3/16","Look for the sector pairs giving 6 or 9.",
  "The pairs (2, 3) and (3, 2) give 6. The pair (3, 3) gives 9. In each spinner 2 and 3 occur once.",
  "There are three favourable sector pairs out of 16, so the probability is ~3/16~.");

section("Group unequal trial paths",undefined,12,[21,22,24,26],
  "When independent trials have different success chances, multiply the actual branch probabilities in each ordered string. Let X count successes. Group the strings by X, add their weights, then use the resulting distribution for events and moments. Equal numbers of successes need not mean equal path probabilities.",
  ["Two different attempts","The success chances of two independent attempts are ~1/2~ and ~3/4~. No successes has probability ~1/8~, exactly one gives ~1/8+3/8=1/2~, and both gives ~3/8~. The mean count is ~0+1/2+2(3/8)=5/4~."]);
ask("The two endpoints","Independent checks succeed with probabilities ~2/5,3/5,4/5~. X counts successes. Give ~P(X=0)~ and ~P(X=3)~.",
  count,start(2,3,4),["6/125","24/125"],"Use three failures for zero, three successes for three.",
  "All failures have probability ~(3/5)(2/5)(1/5)=6/125~.",
  "All successes have probability ~(2/5)(3/5)(4/5)=24/125~.","ordered");
ask("Group the single successes","Three independent attempts have success probabilities ~2/5,3/5,4/5~. Find the probability of exactly one success.",
  count,start(2,3,4),"37/125","Calculate the three separate products ending in a single success count.",
  "For SFF, FSF and FFS the weights over 125 are ~2\\times2\\times1=4~, ~3\\times3\\times1=9~ and ~3\\times2\\times4=24~.",
  "These distinct strings give ~P(X=1)=(4+9+24)/125=37/125~.");
ask("Complete the count distribution","Independent checks have success chances ~2/5,3/5,4/5~. For the number X of successes, give ~P(X=2)~ and ~P(X\\ge2)~.",
  count,start(2,3,4),["58/125","82/125"],"Locate the single failure, then add the all-success path for the second event.",
  "The weights of SSF, SFS and FSS are ~6,16,36~ out of 125, giving ~58/125~.",
  "The all-success weight is ~2\\times3\\times4=24~, so at least two has probability ~82/125~.","ordered");
ask("Mean from the completed table","The success count X takes 0, 1, 2, 3 with respective probabilities ~6/125,37/125,58/125,24/125~. Find its expected value.",
  count,start(2,3,4),"9/5","Use the count as a multiplier of each probability.",
  "The weighted numerator is ~0(6)+37+2(58)+3(24)=225~.",
  "Hence ~E(X)=225/125=9/5~. The expected count need not be a whole number.");
ask("Second moment and variance","For a success count X, the respective weights at 0, 1, 2, 3 are 6, 37, 58, 24 out of 125. Give ~E(X^2)~ and ~\\operatorname{Var}(X)~.",
  count,start(2,3,4),["97/25","16/25"],"Use multipliers 0, 1, 4 and 9 in the second moment.",
  "The second moment is ~(37+4(58)+9(24))/125=485/125=97/25~.",
  "The mean is ~(37+116+72)/125=9/5~. Subtract its square, giving ~97/25-81/25=16/25~.","ordered");
ask("The same mean can hide different counts","Experiment A uses independent success chances ~2/5,3/5,4/5~. Experiment B uses three independent chances of ~3/5~ each. Give the probability of three successes for A and for B.",
  count,start(3,3,3),["24/125","27/125"],"Compare the all-success products directly.",
  "For A the probability is ~(2/5)(3/5)(4/5)=24/125~. For B it is ~(3/5)^3=27/125~.",
  "The count weights for A are ~6,37,58,24~ and for B are ~8,36,54,27~ out of 125. Both give mean ~225/125~, but the distributions differ.","ordered");
ask("An invalid shortcut","Three independent checks have success chances ~2/5,3/5,4/5~. Which statements about the count distribution are true? Select all that apply.",
  count,start(2,3,4),"There are eight complete paths.|There are four possible success counts.|Each path weight uses the rate for its own trial.","Separate the number of strings from the number of possible values.",
  "Each check has two results, giving ~2^3=8~ paths. Counting successes gives just 0, 1, 2 and 3.",
  "The branch rates differ. For instance SFF and FFS have weights 4 and 24 out of 125. Treating all paths as equally likely would change the distribution.",
  ["There are eight complete paths.","There are four possible success counts.","All paths have probability 1/8.","Each path weight uses the rate for its own trial."]);

section("Exit check",undefined,7,[28,29,30],
  "Choose the elementary outcomes, justify their probabilities and apply the scoring rule to each. Combine equal results and check that the probabilities sum to one. Use a second route, such as a complement or a symmetry, to check a selected event before calculating moments.",
  ["Same event two ways","Two independent fair spinners show 1 to 4. A minimum of 1 occurs in seven cells. The complement requires both scores at least 2, with probability ~9/16~. The complement check gives ~1-9/16=7/16~, agreeing with the cell count."]);
ask("A smaller maximum table","Take the larger of two independent uniform results on 1, 2, 3. Give the probability that the maximum is 3 and the expected maximum.",
  extreme,start(3,3,1),["5/9","22/9"],"Count the squares for successive thresholds.",
  "The cumulative counts are 1, 4 and 9, so the counts at 1, 2, 3 are 1, 3, 5. The last gives ~5/9~.",
  "The mean is ~(1+2(3)+3(5))/9=22/9~.","ordered");
ask("Product with a missing value","Two independent equal-sector spinners display 0, 1, 1, 2 and 1, 1, 2, 3. Give the probability that the product is 5 and the probability it is greater than 2.",
  labels,start(5,0,1),[0,"1/4"],"A value between two possible products can be absent.",
  "No available factor pair gives 5, so its probability is zero.",
  "The products above 2 are 3, 4 and 6 with counts 2, 1 and 1. Thus the probability is ~4/16=1/4~.","ordered");
ask("A different set of trials","Three independent tests have success probabilities ~1/5,2/5,4/5~. Give the chance of exactly two successes and the mean number of successes.",
  count,start(1,2,4),["46/125","7/5"],"Collect SSF, SFS and FSS, then complete the other three count weights.",
  "Those three paths weigh ~2,12,32~ out of 125. Exactly two has probability ~46/125~.",
  "The endpoint weights are ~4\\times3\\times1=12~ and ~1\\times2\\times4=8~, leaving 59 for one. The mean is ~(59+2(46)+3(8))/125=7/5~.","ordered");

export const s1FiniteExperimentsDeck=assemble(advancedLessons.find(l=>l.id==="s1FiniteExperiments")!,groups,cards,{model:gap,seed:start(1,4,0)},{
  hook:"A four-by-four grid has sixteen equally likely cells. Why does a gap of one occur more often than a tie?",
  objective:"Construct distributions from elementary outcomes, combining equal values and weighting paths with unequal chances.",
  success:"I can justify each probability in a grid or tree and calculate the moments of the resulting variable.",
  codes:"9709 S1 · 5.4 Discrete random variables · Finite experiments",
  homework:"For two independent uniform scores on 1 to 5 find the chance of an absolute gap of 2. For two independent uniform scores on 1 to 3 find the expected minimum. For independent success chances 1/5, 3/5 and 3/5 find the probability of exactly one success.",
  examples,notes:[
    ["Outcomes","Use equally likely cells or assign actual path weights."],
    ["Differences","Fold opposite signs together, counting zero once."],
    ["Extremes","A maximum at most a threshold requires both scores at most that threshold."],
    ["Repeated labels","Each equally likely physical sector retains its own place."],
    ["Counts","Group disjoint paths by their success count before taking moments."]
  ]
});
