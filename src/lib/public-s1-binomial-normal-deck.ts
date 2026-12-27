import {advancedLessons} from "./public-advanced-lessons";
import type {S1BinomialNormalModel} from "./public-s1-binomial-normal-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1BinomialNormalModel>();
const gate="s1CountGate",upper="s1UpperStep",lower="s1LowerStep",band="s1CountBand",mass="s1CountMass";
const start=(...v:number[])=>[...v,0];


section("Check the count model",undefined,10,[1,2,4,5],
  "First justify a binomial count X with fixed n, independent trials and a common hit probability p. Put ~q=1-p~. For this approximation require both ~np>5~ and ~nq>5~. Use a continuous variable ~Y\\sim N(np,npq)~. The variance is npq, so divide by its square root when standardising.",
  ["Two expected counts","For ~X\\sim B(40,0.3)~, the expected hits and misses are 12 and 28. Both exceed 5. Use ~Y\\sim N(12,8.4)~ because ~40(0.3)(0.7)=8.4~. At the same n with p = 0.1 the expected hits would be only 4."]);
ask("Which count models qualify?","Select all binomial models that pass both tests for a normal approximation.",
  gate,start(25,2),"~B(26,0.2)~|~B(30,0.7)~","Check expected misses even if expected hits are large.",
  "For ~B(25,0.2)~ the expected counts are 5 and 20. For ~B(50,0.9)~ they are 45 and 5. Each fails at equality.",
  "For ~B(26,0.2)~ they are 5.2 and 20.8. For ~B(30,0.7)~ they are 21 and 9. Both pairs pass.",
  ["~B(25,0.2)~","~B(26,0.2)~","~B(50,0.9)~","~B(30,0.7)~"]);
ask("First acceptable sample size","Each independent trial succeeds with probability 0.2. What is the smallest integer n that passes both normal approximation tests?",
  gate,start(24,2),26,"Use strict inequalities for both types of outcome.",
  "The requirements are ~0.2n>5~ and ~0.8n>5~. They give ~n>25~ and ~n>6.25~.",
  "The stronger lower bound is 25, which is excluded. The smallest possible n is 26.");
ask("Rare failures","A machine succeeds with probability 0.9 independently on each attempt. Find the smallest number of attempts for the two expected counts to exceed 5.",
  gate,start(50,9),51,"The less frequent outcome determines the tighter condition.",
  "For failures we need ~0.1n>5~, so ~n>50~. For successes ~0.9n>5~ is already satisfied at 50.",
  "Use 51 attempts. The expected failures are 5.1 and the expected successes are 45.9.");
ask("Match both moments","A sample has ~X\\sim B(100,0.2)~. Give the mean followed by the variance of its approximating normal model.",
  gate,start(30,2),[20,16],"The expected number of misses is a check, not the variance.",
  "The expected counts 20 and 80 pass the tests. Set ~\\mu=np=100(0.2)=20~.",
  "Set ~\\sigma^2=npq=20(0.8)=16~. Hence ~Y\\sim N(20,16)~.","ordered");
ask("Choose the divisor","For ~X\\sim B(50,0.4)~, which number belongs in the denominator of the standardisation of the continuous approximation?",
  gate,start(50,4),"~\\sqrt{12}~","The denominator is measured in counts.",
  "Here ~np=20~ and ~nq=30~, so the approximation passes. The variance is ~50(0.4)(0.6)=12~.",
  "Use ~Z=(Y-20)/\\sqrt{12}~. The standard deviation is the positive square root of the variance.",
  ["~20~","~12~","~\\sqrt{20}~","~\\sqrt{12}~"]);
ask("More trials, different rates","A recorder has 90 independent trials. The first 45 have success probability 0.1 and the last 45 have probability 0.5. Why can we not simply treat the total as ~B(90,0.3)~?",
  gate,start(45,3),"The success probability changes","Check the assumptions before the two numerical tests.",
  "The mean total is ~45(0.1)+45(0.5)=27~, also the mean of the proposed model. But the success probabilities differ.",
  "The proposed binomial model needs one common p. Matching its mean and passing the two expected-count checks cannot replace that assumption.",
  ["There are too few trials","The success probability changes","The mean would be zero","Independence prevents a binomial model"]);

section("Start a right tail",undefined,10,[7,8,9,11],
  "Imagine the bar for integer k extending from ~k-0.5~ to ~k+0.5~. Start a right tail at the left edge of the first included bar. At least k starts at ~k-0.5~. More than k starts at ~k+0.5~. In the questions use the supplied cumulative areas. The lab uses the full normal calculation, so a last digit may differ.",
  ["Read the first included value","For ~X\\sim B(36,0.5)~, 18 and 18 pass. Approximate with ~Y\\sim N(18,9)~. At least 20 starts at 19.5. With ~Z=(Y-18)/3~, the cut is ~(19.5-18)/3=0.5~. From ~\\Phi(0.5)=0.6915~ get ~P(X\\ge20)\\approx0.3085~."]);
ask("At least 55 responses","For ~X\\sim B(100,0.5)~, approximate ~P(X\\ge55)~. Use ~\\Phi(0.9)=0.8159~.",
  upper,start(5,4,0),.1841,"The whole bar at 55 is included.",
  "Both expected counts are 50. Use ~Y\\sim N(50,25)~ and ~Z=(Y-50)/5~. The first bar starts at 54.5.",
  "The cut is ~z=(54.5-50)/5=0.9~. The upper area is ~1-0.8159=0.1841~.");
ask("More than 55 responses","For ~X\\sim B(100,0.5)~, approximate ~P(X>55)~. Use ~\\Phi(1.1)=0.8643~.",
  upper,start(5,4,1),.1357,"The first included count is now 56.",
  "With 50 expected hits and 50 misses, use ~Y\\sim N(50,25)~. The bar at 56 starts at 55.5.",
  "Write ~Z=(Y-50)/5~. The cut is ~(55.5-50)/5=1.1~. The estimate is ~1-0.8643=0.1357~.");
ask("A target below the mean","A group of 100 independent entries each qualifies with probability 0.8. Estimate the probability that at least 76 qualify. Use ~\\Phi(1.125)=0.8697~.",
  upper,start(-4,6,0),.8697,"An upper tail can include more than half the curve.",
  "The expected counts 80 and 20 pass. Use ~Y\\sim N(80,16)~ and ~Z=(Y-80)/4~. Include 76 by starting at 75.5.",
  "The score is ~(75.5-80)/4=-1.125~. By symmetry the required upper area is ~\\Phi(1.125)\\approx0.8697~.");
ask("Count the last six values","There are 16 independent fair tosses. Estimate the chance of 11 or more heads using ~\\Phi(1.25)=0.8944~.",
  upper,start(3,1,0),.1056,"The included counts run from 11 to 16.",
  "The expected heads and tails are both 8. Use ~Y\\sim N(8,4)~ with the boundary at 10.5.",
  "With ~Z=(Y-8)/2~, the cut is ~(10.5-8)/2=1.25~. Use the upper area ~1-0.8944=0.1056~.");
ask("Match one boundary to two events","A normal model uses the region ~Y>53.5~ for a binomial count X. Select every count event represented by this correction.",
  upper,start(3,4,1),"~X>53~|~X\\ge54~","Which bar begins at 53.5?",
  "The first whole bar to the right is 54. Its interval begins at 53.5.",
  "The descriptions more than 53 and at least 54 select exactly those counts. Including 53 would move the boundary left by one.",
  ["~X\\ge53~","~X>53~","~X\\ge54~","~X>54~"]);

section("End a left tail",undefined,10,[12,13,15],
  "For a left tail find the last included bar and use its right edge. At most k ends at ~k+0.5~. Fewer than k ends at ~k-0.5~. Check by writing the complementary count event and locating the shared boundary.",
  ["A strict upper bound","For ~X\\sim B(64,0.5)~ both expected counts are 32. Use ~Y\\sim N(32,16)~. Fewer than 31 ends at 30.5. With ~Z=(Y-32)/4~, this gives ~(30.5-32)/4=-0.375~. The estimated probability is ~1-0.6462=0.3538~ using ~\\Phi(0.375)=0.6462~."]);
ask("At most 17 calls","A count has model ~B(100,0.2)~. Give the corrected upper boundary on the measurement scale for at most 17.",
  lower,start(-3,5,0),17.5,"Keep the entire bar centred on 17.",
  "The expected counts 20 and 80 allow the approximation. In ~X\\le17~ the last included integer is 17.",
  "The right edge of its bar is ~17+0.5=17.5~. Use the normal area to the left of this edge.");
ask("Fewer than 17 calls","Use a normal approximation for ~X\\sim B(100,0.2)~ to estimate ~P(X<17)~. Use ~\\Phi(0.875)=0.8092~.",
  lower,start(-3,5,1),.1908,"The last included integer is 16.",
  "The expected counts are 20 and 80. Use ~Y\\sim N(20,16)~ and ~Z=(Y-20)/4~. The final bar ends at 16.5.",
  "The score is ~(16.5-20)/4=-0.875~. Use ~1-0.8092=0.1908~.");
ask("A shared edge","For ~X\\sim B(36,0.5)~, which two events use the same boundary 19.5 and cover opposite sides of it?",
  lower,start(1,2,0),"~X\\le19~|~X\\ge20~","The boundary sits between 19 and 20.",
  "The lower run ends with the bar for 19. The upper run starts with the bar for 20.",
  "Thus ~X\\le19~ and ~X\\ge20~ are complements, sharing the correction 19.5.",
  ["~X<19~","~X\\le19~","~X\\ge20~","~X>20~"]);
ask("Left of a positive score","Out of 36 independent attempts with hit probability 0.5, estimate the chance of at most 22 hits. Use ~\\Phi(1.5)=0.9332~.",
  lower,start(4,2,0),.9332,"The mean lies inside the region.",
  "The expected counts are 18 and 18. Use ~Y\\sim N(18,9)~ with the right edge of 22 at 22.5.",
  "Write ~Z=(Y-18)/3~. The cut gives ~(22.5-18)/3=1.5~. The cumulative probability is about 0.9332.");
ask("Correct an off-by-one error","A student uses 33.5 for fewer than 33 in a binomial model. By how many count units should the boundary move to the left?",
  lower,start(1,3,0),1,"Compare the last bar included in each calculation.",
  "The proposed 33.5 includes count 33. Fewer than 33 includes only counts up to 32.",
  "Use 32.5. The decrease is ~33.5-32.5=1~ count unit.");

section("Mark both ends",undefined,12,[17,18,20,22],
  "Write the smallest and largest included integers before correcting either end. Move out by a half from those two centres. The width of the corrected interval should be the number of included bars. Convert each end to a z-score before subtracting cumulative areas.",
  ["A half-open range","For ~X\\sim B(100,0.5)~, the expected counts are both 50. The event ~47<X\\le54~ keeps 48 through 54. Use ~Y\\sim N(50,25)~ and ~Z=(Y-50)/5~. The cuts are ~(47.5-50)/5=-0.5~ and ~(54.5-50)/5=0.9~. With cumulative areas 0.3085 and 0.8159 the estimate is ~0.8159-0.3085=0.5074~."]);
ask("Both ends included","Write the two corrected normal boundaries for ~29\\le X\\le35~, in increasing order.",
  band,start(-3,3,3),[28.5,35.5],"Start at the left edge of 29 and end at the right edge of 35.",
  "Seven bars are included, from 29 through 35. Subtract 0.5 from 29 and add 0.5 to 35.",
  "The corrected boundaries are 28.5 and 35.5. Their difference is 7.","ordered");
ask("Neither end included","A count X satisfies ~16<X<24~. Give the two corrected normal boundaries in increasing order.",
  band,start(-3,5,3),[16.5,23.5],"List the first and last integers that survive.",
  "The permitted integers are 17 through 23. The bar for 16 is outside, as is the bar for 24.",
  "Use ~17-0.5=16.5~ and ~23+0.5=23.5~. The width is seven counts.","ordered");
ask("Which integers survive?","For the event ~30\\le X<36~, how many unit bars lie inside its corrected interval?",
  band,start(-2,3,3),6,"Read the two inequality signs separately.",
  "Count 30 belongs but 36 does not. The last included value is 35.",
  "The width from 29.5 to 35.5 is 6. This agrees with ~35-30+1=6~ bars.");
ask("A central band of counts","For ~X\\sim B(64,0.5)~, estimate ~P(29\\le X\\le35)~. Use ~\\Phi(0.875)=0.8092~.",
  band,start(-3,3,3),.6184,"Both limits are the same distance from 32.",
  "Both expected counts are 32. Use ~Y\\sim N(32,16)~ and ~Z=(Y-32)/4~. The two scores are ~(28.5-32)/4=-0.875~ and ~(35.5-32)/4=0.875~.",
  "Subtract the lower area from the upper. The estimate is ~0.8092-(1-0.8092)=0.6184~.");
ask("A band on the high side","For ~X\\sim B(100,0.5)~, estimate ~P(51<X\\le55)~ using ~\\Phi(0.3)=0.6179~ and ~\\Phi(1.1)=0.8643~.",
  band,start(2,4,5),.2464,"Both z-scores should be positive.",
  "Both expected counts are 50. The first bar is 52 and the last is 55. Use ~Z=(Y-50)/5~ for ~Y\\sim N(50,25)~.",
  "The scores are ~(51.5-50)/5=0.3~ and ~(55.5-50)/5=1.1~. The area is about ~0.8643-0.6179=0.2464~.");
ask("An outside event","A count has distribution ~B(36,0.5)~. Estimate the probability of fewer than 17 or more than 19. Use ~\\Phi(0.5)=0.6915~.",
  band,start(-1,2,1),.617,"Find the central strip to exclude or add the two tails.",
  "Both expected counts are 18. For ~Y\\sim N(18,9)~, use ~Z=(Y-18)/3~. The excluded counts 17 to 19 have outer edges 16.5 and 19.5.",
  "The scores are ~(16.5-18)/3=-0.5~ and ~(19.5-18)/3=0.5~. Both tails together give ~2(1-0.6915)=0.6170~.");

section("Represent a single count",undefined,11,[23,24,26],
  "The point event ~Y=k~ has probability zero for a continuous normal variable. A binomial count of k has a whole bar. Cover that bar from ~k-0.5~ to ~k+0.5~. Use Point only and Full bar to see the difference. Compare the approximation with the exact binomial result.",
  ["An exact count at the mean","For ~X\\sim B(16,0.5)~, the expected counts are both 8. Approximate ~P(X=8)~ with ~Y\\sim N(8,4)~. Using ~Z=(Y-8)/2~, scores at 7.5 and 8.5 are −0.25 and 0.25. Use ~\\Phi(0.25)=0.5987~ to obtain ~2(0.5987)-1=0.1974~. The exact binomial result is about 0.1964."]);
ask("One vertical line?","For ~X\\sim B(100,0.2)~, which normal event should approximate exactly 20 successes?",
  mass,start(0,5,1),"~19.5<Y<20.5~","A single count occupies one full unit of width.",
  "The expected counts are 20 and 80. The binomial mass at 20 occupies a bar centred at 20.",
  "Use the region between 19.5 and 20.5. The single point ~Y=20~ has zero probability.",
  ["~Y=20~","~19<Y<21~","~19.5<Y<20.5~","~20<Y<21~"]);
ask("Fifty successes","In 100 independent fair trials, estimate the probability of exactly 50 successes. Use ~\\Phi(0.1)=0.5398~.",
  mass,start(0,4,0),.0796,"The corrected interval is symmetric about 50.",
  "Both expected counts are 50. Use ~Y\\sim N(50,25)~ and ~Z=(Y-50)/5~. The cuts give ~(49.5-50)/5=-0.1~ and ~(50.5-50)/5=0.1~.",
  "The table calculation is ~0.5398-(1-0.5398)=0.0796~.");
ask("A count above the centre","For ~X\\sim B(100,0.5)~, estimate ~P(X=55)~. Use ~\\Phi(0.9)=0.8159~ and ~\\Phi(1.1)=0.8643~.",
  mass,start(5,4,0),.0484,"Use the difference between the two adjacent tail calculations.",
  "Both expected counts are 50. For ~Y\\sim N(50,25)~ use ~Z=(Y-50)/5~. The bar edges give ~(54.5-50)/5=0.9~ and ~(55.5-50)/5=1.1~.",
  "Subtract to estimate the strip area as ~0.8643-0.8159=0.0484~.");
ask("Compare two calculations","For a particular count the exact binomial probability rounds to 0.1964 and the corrected table estimate is 0.1974. Find the absolute difference of the displayed probabilities to four decimal places.",
  mass,start(0,1,0),"0.0010","Compare probabilities on the same scale.",
  "The displayed approximation lies above the displayed exact probability, so subtract the latter from the former.",
  "The difference is ~0.1974-0.1964=0.0010~. The half-unit correction improves the event description but cannot guarantee equality.","precision");
ask("What the checks guarantee","A binomial count has 20 expected successes and 80 expected failures. Select every justified statement.",
  mass,start(0,5,0),"Both expected counts pass|An exact binomial calculation is still possible","Distinguish a suitability check from an error bound.",
  "Both expected counts exceed 5. The normal method is available and the original binomial model remains valid.",
  "No exact agreement or particular accuracy is guaranteed. The normal probability for a single count still requires a strip.",
  ["Both expected counts pass","An exact binomial calculation is still possible","The normal answer is exact","A normal point now has positive probability"]);

section("Exit check",undefined,7,[28,29,30],
  "Write the two expected counts, the mean and the variance. Name the first or last included integers. Only then draw the corrected region, standardise and calculate. Check the answer against the sketch.",
  ["A final boundary check","For ~X\\sim B(100,0.2)~, expected counts 20 and 80 pass. The complement of ~X\\le22~ starts at 23. Both use 22.5. For ~Y\\sim N(20,16)~, ~Z=(Y-20)/4~ gives ~(22.5-20)/4=0.625~. With ~\\Phi(0.625)=0.7340~, the two estimates are 0.7340 and 0.2660."]);
ask("Exit · a threshold case","A trial succeeds with probability 0.8. There are 25 independent trials. Which recommendation follows from the two expected-count checks?",
  gate,start(25,8),"Use the binomial because expected failures equal 5","Check the smaller expected count carefully.",
  "The expected successes equal ~25(0.8)=20~ and the expected failures equal ~25(0.2)=5~.",
  "Both must be strictly above 5. Use the binomial here because the expected failures are exactly 5.",
  ["Use the normal because both are at least 5","Use the binomial because expected failures equal 5","The mean is too low","The variance must exceed 25"]);
ask("Exit · a strict right tail","A count has distribution ~B(64,0.5)~. Estimate ~P(X>35)~ using ~\\Phi(0.875)=0.8092~.",
  upper,start(3,3,1),.1908,"Start at the bar for 36.",
  "The expected counts are both 32. Use ~Y\\sim N(32,16)~ and ~Z=(Y-32)/4~. The boundary is 35.5.",
  "The score is ~(35.5-32)/4=0.875~. The right tail is about ~1-0.8092=0.1908~.");
ask("Exit · a mixed pair of signs","For ~X\\sim B(100,0.2)~, estimate ~P(17<X\\le24)~. Use ~\\Phi(0.625)=0.7340~ and ~\\Phi(1.125)=0.8697~.",
  band,start(-2,5,4),.6037,"Identify the first and last included integers.",
  "The expected counts 20 and 80 pass. Cover 18 through 24 with edges at 17.5 and 24.5. Use ~Z=(Y-20)/4~ for ~Y\\sim N(20,16)~.",
  "The scores are ~(17.5-20)/4=-0.625~ and ~(24.5-20)/4=1.125~. Subtract the left areas to obtain ~0.8697-(1-0.7340)=0.6037~.");

export const s1BinomialNormalDeck=assemble(advancedLessons.find(l=>l.id==="s1BinomialNormal")!,groups,cards,{model:gate,seed:start(25,2)},{
  hook:"A count can equal 20 with positive probability. A continuous normal reading has zero probability of being exactly 20. How can one represent the other?",
  objective:"Decide when a binomial count can be approximated by a normal variable and convert its integer events into continuous areas.",
  success:"I can justify the approximation, match the moments, show the half-unit boundaries and check the estimate against exact bars.",
  codes:"9709 S1 · 5.5 The normal distribution · Binomial approximation",
  homework:"Find the smallest trial count that passes both checks for ~p=0.25~. For ~X\\sim B(100,0.5)~, sketch and estimate the probability of fewer than 46 hits, then the probability of exactly 45 hits. Use ~\\Phi(0.9)=0.8159~ and ~\\Phi(1.1)=0.8643~. Show every boundary.",
  examples,notes:[
    ["Check","Fixed n, independent trials and constant p. Require both ~np>5~ and ~n(1-p)>5~."],
    ["Moments","Use mean np and variance npq, where ~q=1-p~. Take a square root before standardising."],
    ["Right tail","At least k begins at ~k-0.5~. More than k begins at ~k+0.5~."],
    ["Left tail","At most k ends at ~k+0.5~. Fewer than k ends at ~k-0.5~."],
    ["Between","Cover every included bar in full. A single included count occupies a strip of width one."]
  ]
});
