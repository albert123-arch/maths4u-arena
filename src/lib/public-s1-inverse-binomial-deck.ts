import {advancedLessons} from "./public-advanced-lessons";
import type {S1InverseBinomialModel} from "./public-s1-inverse-binomial-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1InverseBinomialModel>();
const stats="s1MeanSpread",solve="s1MomentInverse",pair="s1TwinChances",trials="s1TrialLimit",cut="s1CountLimit";
const start=(...v:number[])=>[...v,0];


section("Read the two moments",undefined,10,[1,2,4],
  "For ~X\\sim\\mathrm B(n,p)~, write ~\\mu=E(X)=np~ and ~v=\\operatorname{Var}(X)=np(1-p)~. Standard deviation is ~\\sqrt v~. An expected count may be fractional. Counting failures instead replaces p by ~1-p~. This changes the mean unless the chances are equal and leaves variance unchanged.",
  ["A set of twelve sensors","Each of twelve independent sensors triggers with chance ~1/4~. The trigger count has mean ~12/4=3~ and variance ~3(3/4)=9/4~. The standard deviation is ~\\sqrt{9/4}=3/2~."]);
ask("A delivery round","Twenty independent deliveries each need a signature with probability 0.3. Give the mean and variance of the number needing signatures.",
  stats,start(3,5,0),[6,"21/5"],"Use the same success definition in both formulae.",
  "The count has distribution ~\\mathrm B(20,0.3)~. Its mean is ~20(0.3)=6~.",
  "Multiply the mean by the failure chance to get ~6(0.7)=4.2~.","ordered");
ask("Count the other outcome","Each of twenty independent calls goes unanswered with probability 0.3. Give the mean and variance of the number answered.",
  stats,start(3,5,1),[14,"21/5"],"An answered call now counts as a success.",
  "The answer chance is ~1-0.3=0.7~, so the expected count is ~20(0.7)=14~.",
  "The variance is ~20(0.7)(0.3)=4.2~. The two complementary counts have equal variance.","ordered");
ask("Standard deviation of a fair count","For ~X\\sim\\mathrm B(16,1/2)~, give the variance and standard deviation in that order.",
  stats,start(5,4,0),[4,2],"Use a square root only after computing variance.",
  "The mean is ~16/2=8~. Hence variance is ~8(1/2)=4~.",
  "The standard deviation is the positive square root, ~\\sqrt4=2~.","ordered");
ask("A second moment","A binomial count has 12 trials with success probability 0.2. Find ~E(X^2)~.",
  stats,start(2,3,0),"192/25","Use the link between variance and the two moments.",
  "Here ~E(X)=12/5~ and ~\\operatorname{Var}(X)=(12/5)(4/5)=48/25~.",
  "Then ~E(X^2)=\\operatorname{Var}(X)+[E(X)]^2=(48+144)/25=192/25~.");
ask("Fixed outcome","For twelve independent trials each certain to succeed, give the expected number of failures and its variance.",
  stats,start(10,3,1),[0,0],"A count that is always the same has no spread.",
  "Failure has probability zero. The number of failures is always zero and has mean zero.",
  "Its variance is ~12(0)(1)=0~. The case is deterministic.","ordered");

section("Recover the parameters",undefined,11,[6,7,9,10],
  "When ~\\mu>0~, dividing variance by mean cancels the unknown n. Hence ~1-p=v/\\mu~, ~p=1-v/\\mu~ and ~n=\\mu/p~. Check that the probability is possible and that n is a positive integer. If the mean is zero with positive n, p must be zero and the moments do not determine n.",
  ["A hidden batch size","The exact mean is 6 and variance is 2. The failure probability is ~2/6=1/3~, giving ~p=2/3~. Now ~n=6/(2/3)=9~. Substitution returns ~9(2/3)(1/3)=2~."]);
ask("A count from its moments","A binomial count has mean 2 and variance ~3/2~. Give p first and n second.",
  solve,start(6,2,0),["1/4",8],"The ratio of variance to mean gives the failure chance.",
  "Calculate ~1-p=(3/2)/2=3/4~, so ~p=1/4~.",
  "Divide the mean by p to get ~n=2/(1/4)=8~. This also gives variance ~2(3/4)=3/2~.","ordered");
ask("A spread in count units","A binomial count has mean 3 and standard deviation ~3/2~. Find p and n.",
  solve,start(6,3,1),["1/4",12],"Square the supplied spread.",
  "The variance is ~9/4~, giving ~1-p=(9/4)/3=3/4~ and ~p=1/4~.",
  "Then ~n=3/(1/4)=12~. The square root of ~12(1/4)(3/4)~ is indeed ~3/2~.","ordered");
ask("Test an exact report","The exact mean is 2 and the variance is 2. Select the correct conclusion for a binomial count with finitely many trials.",
  solve,start(8,2,0),"No such count","Consider what the ratio would say about p.",
  "The ratio gives ~1-p=2/2=1~, forcing ~p=0~.",
  "This would make ~np=0~, contradicting the positive mean. No finite trial count can work.",
  ["Two fair trials","A certain score of two","No such count"]);
ask("A fractional trial count","A report gives exact binomial mean 2 and variance ~3/4~. Work out the proposed p and the implied n before deciding whether to accept the report.",
  solve,start(3,2,0),["5/8","16/5"],"Give the unrounded pair, even if it is impossible.",
  "Use ~p=1-(3/4)/2=5/8~.",
  "The implied count is ~n=2/(5/8)=16/5~. A non-integer number of trials is impossible, so reject the report.","ordered");
ask("Exact first and second moments","A binomial variable has ~E(X)=4~ and ~E(X^2)=18~. Give n and then p.",
  solve,start(8,4,0),[8,"1/2"],"First recover variance from the raw second moment.",
  "The variance is ~18-4^2=2~. Thus ~p=1-2/4=1/2~.",
  "The number of trials is ~4/(1/2)=8~. Enter n before p.","ordered");

section("Keep both variance branches",undefined,10,[11,12,13,15],
  "For fixed n, variance is ~np(1-p)=n(1/4-(p-1/2)^2)~. Its largest value is ~n/4~. Below that maximum two reflected probabilities can give the same spread. A condition on the mean can choose between them.",
  ["Two matching spreads","For ten trials the variance is 2.1. Dividing by 10 gives ~p(1-p)=0.21~. Rearrange to ~(p-0.3)(p-0.7)=0~. Both probabilities work. Their means are 3 and 7."]);
ask("Solve for both chances","For ~X\\sim\\mathrm B(20,p)~, the variance is ~16/5~. Give both possible p values, smaller first.",
  pair,start(2,4,0),["1/5","4/5"],"Divide by the trial count and solve a quadratic.",
  "Here ~p(1-p)=16/100~. Rearrange to ~p^2-p+0.16=0~.",
  "The factors are ~p-0.2~ and ~p-0.8~. Both roots lie between zero and one.","ordered");
ask("A restriction on the mean","For 20 binomial trials the variance is 3.2. The mean exceeds 10. Give the success chance and the mean.",
  pair,start(2,4,2),["4/5",16],"Which reflected probability gives more than half the trials as the mean?",
  "Solving ~p(1-p)=3.2/20=0.16~ gives 0.2 and 0.8.",
  "The candidate means are 4 and 16. Only the larger works, so ~p=0.8~ and the mean is 16.","ordered");
ask("The highest possible spread","Find the largest variance for a binomial variable with 15 trials and the probability that gives this maximum.",
  pair,start(5,3,0),["15/4","1/2"],"Complete the square in p.",
  "Write the variance as ~15(1/4-(p-1/2)^2)~. The subtracted term cannot be negative.",
  "It vanishes only at ~p=1/2~. The maximum is ~15/4~.","ordered");
ask("Choose feasible variances","Which of these exact variances can occur for a binomial count with 10 trials? Allow p to equal 0 or 1. Select all that apply.",
  pair,start(5,2,0),"0|1.6|2.5","The endpoints and the midpoint of the probability range matter.",
  "The range is ~0\\le10p(1-p)\\le2.5~. Zero occurs at an endpoint and 2.5 at the midpoint.",
  "At ~p=0.2~ the variance is 1.6. A value of 2.6 exceeds the maximum.",
  ["0","1.6","2.5","2.6"]);
ask("A rare success","In 25 independent trials the count has standard deviation 2. A success is less likely than a failure. Find p and the expected count.",
  pair,start(2,5,1),["1/5",5],"Use variance 4 and then apply the context.",
  "The equation ~25p(1-p)=4~ gives ~p=0.2~ or ~0.8~.",
  "Being less likely than failure requires ~p<0.5~. Hence ~p=0.2~ and ~E(X)=25(0.2)=5~.","ordered");

section("Find a boundary in the trial count",undefined,10,[16,17,19],
  "Write ~q=1-p~. For ~0<q<1~, the chance of zero successes, ~q^n~, decreases as n increases. The chance of at least one, ~1-q^n~, increases. If ~q^n\\le b~, take logarithms. Since ~\\log q<0~, dividing reverses the inequality to ~n\\ge\\log b/\\log q~. Always check the original rule at neighbouring integers.",
  ["A short search","Each independent search has chance 0.4 of finding a tag. For at least a 0.75 chance overall, require ~0.6^n\\le0.25~. At 2 searches the failure chance is 0.36. At 3 it is 0.216. The smallest n is 3."]);
ask("Allow an exact match","Each independent attempt succeeds with probability ~1/2~. Find the least number of attempts giving probability at least ~7/8~ of one or more successes.",
  trials,start(3,0,0),3,"Find the largest permitted chance of no successes.",
  "Require ~(1/2)^n\\le1/8~. At three attempts this is exactly ~1/8~.",
  "Two attempts leave chance ~1/4~ of no successes, too large. The minimum is 3.");
ask("Change one word","Independent attempts have success probability ~1/2~. Find the least number giving a probability strictly greater than ~7/8~ of at least one success.",
  trials,start(3,0,1),4,"Equality now fails the target.",
  "Require ~(1/2)^n<1/8~. At three trials the two sides are equal.",
  "Four trials give failure chance ~1/16~, so success chance ~15/16~. Four is minimal.");
ask("Logs and rounding","Each independent check detects a defect with probability ~1/4~. Find the smallest number of checks giving at least a ~3/4~ probability of detection.",
  trials,start(5,1,0),5,"Reduce the problem to a power of three quarters.",
  "Require ~(3/4)^n\\le1/4~, giving ~n\\ge\\log(1/4)/\\log(3/4)\\approx4.82~.",
  "At 4 checks the miss chance is ~81/256>1/4~. At 5 it is ~243/1024<1/4~. Choose 5.");
ask("Protect a quiet run","Each independent cycle has probability ~1/3~ of a signal. For what largest integer n is the probability of no signal in n cycles at least ~1/9~?",
  trials,start(5,2,2),5,"The no-signal probability falls with each cycle.",
  "Require ~(2/3)^n\\ge1/9~. At five cycles ~32/243>27/243~.",
  "At six cycles ~64/729<81/729~. The last permitted count is 5.");
ask("An upper limit with equality","Each independent round has probability ~1/2~ of a fault. Give the largest round count for which the probability of no faults is at least ~1/8~, then the largest for which it is strictly greater than ~1/8~.",
  trials,start(3,0,2),[3,2],"Check two, three and four rounds.",
  "The survival chances are ~1/4,1/8,1/16~ for 2, 3 and 4 rounds.",
  "Equality permits 3 rounds. Strict inequality stops at 2. Survival decreases thereafter.","ordered");

section("Keep n fixed and move the count",undefined,12,[21,22,25,27],
  "A rule that triggers when ~X\\ge r~ uses the upper tail. Here n stays fixed while r changes. Raising r removes exactly ~P(X=r)~ from the old tail. For the least r below a ceiling, show that the new tail meets the rule and the preceding one exceeds it.",
  ["An alert on four trials","For ~X\\sim\\mathrm B(4,1/2)~ an alert must have probability at most 0.2. At ~r=3~ the tail is ~5/16~. At ~r=4~ it is ~1/16~. Since the tail decreases, the least suitable r is 4."]);
ask("An alert at six","If ~X\\sim\\mathrm B(8,1/2)~, find ~P(X\\ge6)~.",
  cut,start(6,2,1),"37/256","Sum the final three weights.",
  "The possibilities 6, 7 and 8 have weights ~\\binom86=28~, 8 and 1 out of ~2^8~.",
  "The sum is ~(28+8+1)/256=37/256~.");
ask("Keep alerts below a tenth","A monitor triggers if at least r of eight independent fair switches show on. Give the least r for which the trigger probability is at most 0.1, then give that probability.",
  cut,start(7,2,1),[7,"9/256"],"Try the two thresholds 6 and 7.",
  "At six, the upper tail is ~37/256>0.1~. Raising the threshold removes ~28/256~.",
  "At seven it is ~9/256<0.1~. Therefore the minimum is 7.","ordered");
ask("An exact ceiling","Let ~X\\sim\\mathrm B(8,1/2)~. Find the least r satisfying ~P(X\\ge r)\\le9/256~ and then the least for ~P(X\\ge r)<9/256~.",
  cut,start(7,2,3),[7,8],"Do not round the two sides to decimals.",
  "The tails at 6, 7 and 8 have weights 37, 9 and 1 respectively out of 256.",
  "The inclusive rule first holds at 7. For the strict rule the first match is 8.","ordered");
ask("Measure the step","A counter has distribution ~\\mathrm B(8,1/2)~. By how much does the chance of a trigger fall when the threshold rises from at least 5 to at least 6?",
  cut,start(5,2,0),"7/32","Only one count disappears.",
  "The difference between the tails is ~P(X=5)~.",
  "There are ~\\binom85=56~ such paths out of 256. The fall is ~56/256=7/32~.");
ask("A less frequent signal","For ~X\\sim\\mathrm B(8,1/4)~, find the least integer r giving ~P(X\\ge r)\\le0.05~. The probability weights at 4, 5, 6, 7, 8 are 5670, 1512, 252, 24, 1 out of 65536.",
  cut,start(4,1,2),5,"Check the totals from 4 and from 5.",
  "The weight from 4 is 7459. Since ~20(7459)>65536~, this exceeds the ceiling.",
  "Remove 5670. The remaining weight is 1789, with ~20(1789)<65536~. The least threshold is 5.");
ask("An unattainable trigger","Eight independent inspections each detect a signal with probability ~3/4~. A trigger needs at least r detections and must have probability at most 0.1. Allow r from 0 to 9. Find the smallest r, even if the trigger then never fires.",
  cut,start(8,3,1),9,"Check whether even an all-success event is rare enough.",
  "At eight the chance is ~(3/4)^8=6561/65536~. This is just above one tenth since ~65610>65536~.",
  "A threshold of nine has probability zero. Every threshold up to eight exceeds the ceiling, so the answer is 9.");
ask("Translate a strict instruction","For ~X\\sim\\mathrm B(8,1/2)~, find the smallest non-negative integer k for which ~P(X>k)\\le1/4~.",
  cut,start(6,2,0),5,"The lab threshold r equals k plus one.",
  "The weight at 5 or above is ~56+37=93~ out of 256. From 6 onwards it is 37 out of 256.",
  "Since ~93>64~ and ~37<64~, the first qualifying r is 6. Thus ~k=r-1=5~.");

section("Check the original condition",undefined,7,[28,29,30],
  "After recovering parameters, substitute them into both original conditions. For an integer boundary use exact comparisons on both sides. Name what is changing, the number of trials or the threshold on the count.",
  ["A second check","Suppose the mean is 3 and variance is 1.5. The probability is ~1-1.5/3=0.5~ and n is 6. Substituting gives ~6(0.5)=3~ and ~6(0.5)(0.5)=1.5~ as required."]);
ask("Exit · use the correct spread","A binomial count has mean 6 and standard deviation 2. Find p then n.",
  solve,start(8,6,1),["1/3",18],"Convert the standard deviation to a variance.",
  "The variance is 4, so ~1-p=4/6~ and ~p=1/3~.",
  "The number of trials is ~6/(1/3)=18~. Check ~18(1/3)(2/3)=4~.","ordered");
ask("Exit · retain the low branch","A binomial count with 20 trials has variance 4.2 and mean at most 10. Find p and the mean.",
  pair,start(3,4,1),["3/10",6],"Both reflected probabilities give the stated variance.",
  "Solving ~p(1-p)=0.21~ gives ~p=0.3~ or ~0.7~.",
  "The second makes the mean 14. The first gives 6, within the limit. Hence ~p=0.3~ and the mean is 6.","ordered");
ask("Exit · first successful batch size","Each independent packet contains a code with probability ~1/5~. Find the minimum packet count giving a probability of at least 0.9 of finding a code.",
  trials,start(10,3,0),11,"Compare the chance of no code with 0.1.",
  "Require ~(4/5)^n\\le0.1~. At 10 packets the chance of none is ~0.1073741824~.",
  "At 11 it falls to ~0.08589934592~. The chance of no code decreases, so 11 is the first valid count.");

export const s1InverseBinomialDeck=assemble(advancedLessons.find(l=>l.id==="s1InverseBinomial")!,groups,cards,{model:pair,seed:start(3,4,0)},{
  hook:"Two machines have the same variance in their daily counts. Could one have more than twice the expected count of the other?",
  objective:"Use binomial moments, recover every feasible parameter and justify trial or count boundaries with neighbouring integers.",
  success:"I can distinguish standard deviation from variance, check both roots and prove that an integer is minimal or maximal.",
  codes:"9709 S1 · 5.4 Discrete random variables · Parameters and thresholds",
  homework:"A binomial count has mean 5 and variance 2.5. Find n and p. With 16 trials and variance 3, find both possible success chances. Each independent test has chance 0.3 of a hit. How many tests are needed for the chance of at least one hit to exceed 0.8?",
  examples,notes:[
    ["Scale","Variance is mean times failure probability. Standard deviation is its square root."],
    ["Inverse","Recover p first, then check that n is an integer."],
    ["Symmetry","Reflecting p about one half preserves variance."],
    ["Trial boundary","The no-success probability falls as n grows for a fixed chance between zero and one."],
    ["Count boundary","Raising an inclusive threshold by one removes exactly one point probability."]
  ]
});
