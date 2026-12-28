import {advancedLessons} from "./public-advanced-lessons";
import type {S1ConditionalProcessesModel} from "./public-s1-conditional-processes-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1ConditionalProcessesModel>();
const mix="s1MixTables",transfer="s1TransferCount",limit="s1TruncatedTable",signal="s1ObservedScores",retry="s1RetryRewards";
const start=(...v:number[])=>[...v,0];


section("Mix two distributions",undefined,10,[1,2,4],
  "If one of two sources is chosen first, the source is part of the experiment. For each possible score x, add the two joint routes. Thus ~P(X=x)=P(A)P(X=x\\mid A)+P(B)P(X=x\\mid B)~ when A and B are disjoint and cover all choices. Use the same source weights for each column.",
  ["A choice of routes","Use route A with probability ~1/3~ or B otherwise. A gives 0 or 2 points equally often. B always gives 1 point. The probabilities at 0, 1, 2 are ~1/6,2/3,1/6~. The mean is ~2/3+2(1/6)=1~."]);
ask("Two contributions to one score","Choose box A with probability ~2/5~, otherwise B. Draw a uniform ticket. A contains 0, 1, 1, 1, 2 and B contains 0, 1, 2, 2, 2. Give the probabilities of A and score 2, then B and score 2.",
  mix,start(2,0,2),["2/25","9/25"],"Use the probability of reaching each box.",
  "A has one 2 among five tickets. Its contribution is ~(2/5)(1/5)=2/25~.",
  "B has three 2s. Its contribution is ~(3/5)(3/5)=9/25~.","ordered");
ask("Construct the mixture row","Choose A with probability ~2/5~ or B otherwise. A uniform ticket comes from A with labels 0, 1, 1, 1, 2 or from B with labels 0, 1, 2, 2, 2. Give the probabilities at 0, 1 and 2, in order.",
  mix,start(2,0,2),["1/5","9/25","11/25"],"Weight the count rows 1, 3, 1 and 1, 1, 3.",
  "In units of ~1/25~ the A contributions are 2, 6, 2 and the B contributions are 3, 3, 9.",
  "Add by score to get 5, 9, 11. Divide by 25. The probabilities total one.","ordered");
ask("A mean from two sources","A score has probabilities ~5/25,9/25,11/25~ at values 0, 1, 2. Give its mean and second moment.",
  mix,start(2,0,2),["31/25","53/25"],"Use multipliers 0, 1, 2 for the mean and 0, 1, 4 for the second moment.",
  "The weighted mean is ~(9+2(11))/25=31/25~.",
  "For the second moment, square the score before weighting. This gives ~(9+4(11))/25=53/25~.","ordered");
ask("Reverse a mixture","A is selected with probability ~2/5~, B otherwise. The probability of score 2 is ~1/5~ in A and ~3/5~ in B. Given that the observed score is 2, find the probability of A.",
  mix,start(2,0,2),"2/11","Keep the route information until the last division.",
  "The A route gives ~(2/5)(1/5)=2/25~. The B route gives ~(3/5)(3/5)=9/25~.",
  "The condition retains a total probability of ~11/25~. The required share is ~(2/25)/(11/25)=2/11~.");
ask("Recover a source weight","Score 2 occurs with probability ~1/5~ at A and ~3/5~ at B. The overall probability of 2 is ~7/25~. What is the probability that A was selected before the score was seen?",
  mix,start(3,0,2),"4/5","Let the prior A share be x and use its complement for B.",
  "Solve ~x/5+3(1-x)/5=7/25~. Multiplying by 25 gives ~15-10x=7~.",
  "Thus ~x=4/5~. Check with ~4/25+3/25=7/25~.");

section("Transfer before selecting a pair",undefined,11,[6,7,8,10],
  "Move one item to the destination first. Write the destination stock on each route. If two objects are then chosen uniformly without replacement, count the unordered pairs for each possible number of marks. Weight each table by the chance of its transfer and combine columns. Preserve the route weights to reverse an observation.",
  ["An arrival among three","Three objects include one mark. A fourth object is added, marked with probability ~1/2~. A pair drawn uniformly has two marks only if a mark arrived. Then exactly one of the six pairs works, giving overall probability ~(1/2)(1/6)=1/12~."]);
ask("Update the receiving box","A source contains 3 marked and 2 plain discs. A destination holds 2 marked and 2 plain discs. Transfer one uniformly to the destination and choose a uniform pair there. Give the chance of two marks conditional on a marked arrival, then conditional on a plain arrival.",
  transfer,start(3,2,2),["3/10","1/10"],"The new destination has five objects on either route.",
  "A marked arrival leaves three marked objects. Among ten pairs, ~\\binom32=3~ have two marks.",
  "A plain arrival leaves only two marked objects, giving one marked pair out of ten.","ordered");
ask("Combine the two sample tables","Transfer a uniform disc from 3 marked and 2 plain into a box with 2 marked and 2 plain. A pair is chosen uniformly from the new box. Give the probabilities of 0, 1 and 2 marks in this pair.",
  transfer,start(3,2,1),["9/50","3/5","11/50"],"After the transfer the numbers of marks are either three or two.",
  "For a marked arrival the pair counts are 1, 6, 3. For a plain arrival the counts are 3, 6, 1. Each row totals ten.",
  "Weight the first row by 3 and the second by 2. The resulting weights 9, 30, 11 out of 50 give the three probabilities.","ordered");
ask("See two marks and look back","From 3 marked and 2 plain discs transfer one at random to a box of 2 marked and 2 plain. A random pair from the new box contains two marks. Find the probability the transferred disc was marked.",
  transfer,start(3,2,2),"9/11","A plain transfer could still leave two marks available.",
  "Marked transfer and two marks has probability ~(3/5)(3/10)=9/50~. Plain transfer and two marks gives ~(2/5)(1/10)=2/50~.",
  "The reverse probability is ~9/(9+2)=9/11~.");
ask("An uninformative observation","A transfer from 3 marked and 2 plain discs goes to a box of 2 marked and 2 plain. A uniform pair from the new box contains exactly one mark. Find the probability the random transfer was marked.",
  transfer,start(3,2,1),"3/5","Compare the probabilities of this observation on the two routes.",
  "With three marks or with two marks in five discs, there are ~3\\times2=6~ mixed pairs among ten.",
  "The same factor ~6/10~ multiplies the prior shares. It cancels on division, so the marked transfer probability remains ~3/5~.");
ask("A forced transfer","Transfer a uniform item from a source of 2 marked and 3 plain into a destination of 1 marked and 3 plain. Draw a uniform pair from the destination. Give the probability of two marks and then the probability of a marked transfer given two marks.",
  transfer,start(2,1,2),["1/25",1],"Which transfer makes the event possible?",
  "Only a marked transfer allows two marks in the pair. With two marks among five there is one favourable pair out of ten.",
  "The probability is ~(2/5)(1/10)=1/25~. Given this event the transfer must have been marked, so its conditional probability is one.","ordered");

section("Retain and rescale",undefined,10,[11,12,13,15],
  "If a condition C excludes some values, give them weight zero. Keep the relative weights of the surviving values and divide by their total. Calculate the mean and second moment using these new probabilities. This works when ~P(C)>0~. The outside values must not contribute to the conditional mean.",
  ["Remove a low score","Scores 0, 1, 2 have weights 4, 3, 1. Given a positive score, the new probabilities at 1, 2 are ~3/4,1/4~. The conditional mean is ~5/4~ and the variance is ~7/4-(5/4)^2=3/16~."]);
ask("Restrict to higher scores","A variable X has weights 1, 2, 3, 4 at scores 0 to 3. Give ~P(X\\ge2)~ and ~P(X=3\\mid X\\ge2)~.",
  limit,start(2,0,0),["7/10","4/7"],"Use the original denominator first and the surviving denominator second.",
  "The scores 2 and 3 account for ~3+4=7~ units out of ten.",
  "Within those seven units, four give score 3. The conditional probability is ~4/7~.","ordered");
ask("Conditional mean and variance","The weights at scores 0, 1, 2, 3 are 1, 2, 3, 4. Given a score of at least 2, find its conditional mean and variance.",
  limit,start(2,0,0),["18/7","12/49"],"Only the last two scores contribute to either moment.",
  "Use weights 3 and 4 over 7. The mean is ~(2(3)+3(4))/7=18/7~ and the second moment is ~(4(3)+9(4))/7=48/7~.",
  "Subtract the squared mean to get ~48/7-324/49=12/49~.","ordered");
ask("Exclude an interior score","Scores 0 through 3 have weights 1, 2, 3, 4. Given that the score is not 2, find its mean and variance.",
  limit,start(2,0,2),[2,"10/7"],"The retained values need not be consecutive.",
  "The weights 1, 2, 4 at 0, 1, 3 give mean ~(2+12)/7=2~ and second moment ~(2+36)/7=38/7~.",
  "The variance is ~38/7-4=10/7~. The conditional mean can equal the excluded value.","ordered");
ask("Check an incorrect shortcut","The weights at scores 0 to 3 are 1, 2, 3, 4. Someone divides the original mean 2 by ~P(X\\le2)=3/5~ to claim a conditional mean of ~10/3~. Find the correct conditional mean.",
  limit,start(2,0,1),"4/3","The claimed value exceeds every retained score.",
  "Remove the score 3 and its contribution. The remaining weights 1, 2, 3 give total 6 and weighted sum ~0+2+6=8~.",
  "Thus the conditional mean is ~8/6=4/3~. The original mean still included outcomes outside the condition.");
ask("A single remaining score","All of 0, 1, 2, 3 have positive probabilities. Given that the score is at least 3, give the conditional mean and variance.",
  limit,start(3,0,0),[3,0],"There is only one possible value left.",
  "The conditional table assigns probability one to 3. Its mean is 3 and its second moment is 9.",
  "The variance is ~9-3^2=0~.","ordered");

section("Observe a signal about a hidden value",undefined,10,[16,17,19],
  "A signal H can change the weights even when every score remains possible. Multiply each original probability by ~P(H\\mid X=x)~. These products are joint probabilities. Add them to get the probability of H, then divide by this total to form the conditional distribution.",
  ["An informative light","Scores 0 and 1 have equal initial probabilities. A light appears with chance ~1/4~ at 0 and ~3/4~ at 1. The joint probabilities are ~1/8~ and ~3/8~. Given the light, the updated probabilities are ~1/4~ and ~3/4~. Both scores are still possible."]);
ask("Find the signal probability","Hidden scores 0, 1, 2 have respective probabilities ~0.2,0.5,0.3~. A light appears with respective chances ~1/5,2/5,4/5~. Find the probability of a light.",
  signal,start(2,1,4),"12/25","Find one contribution from each score.",
  "In units of ~1/50~ the three contributions are ~2(1)=2~, ~5(2)=10~ and ~3(4)=12~.",
  "Their total is ~24/50=12/25~.");
ask("Update a hidden score","The probabilities of scores 0, 1, 2 are ~0.2,0.5,0.3~. The chances of a signal at these scores are ~1/5,2/5,4/5~ respectively. Given the signal, give the three new probabilities in score order.",
  signal,start(2,1,4),["1/12","5/12","1/2"],"Keep the weight products in their original order.",
  "The joint signal weights are 2, 10, 12 out of 50, with total 24 out of 50.",
  "Divide each weight by 24. This gives ~1/12,5/12,1/2~, adding to one.","ordered");
ask("Moments after a signal","Given a signal, weights for hidden scores 0, 1, 2 are 2, 10, 12. Give the conditional mean and variance.",
  signal,start(2,1,4),["17/12","59/144"],"Normalise using the signal weight.",
  "The mean is ~(10+24)/24=17/12~ and the second moment is ~(10+48)/24=29/12~.",
  "The variance is ~29/12-289/144=59/144~.","ordered");
ask("An equally likely signal","Hidden scores 0, 1, 2 have probabilities ~0.2,0.5,0.3~. A signal has chance ~2/5~ for each score. Given the signal, find the probability of score 2 and the conditional mean.",
  signal,start(2,2,2),["3/10","11/10"],"The same positive factor multiplies every entry.",
  "The common factor ~2/5~ cancels when the weights are normalised. Thus score 2 retains probability ~3/10~.",
  "The conditional mean remains ~0(0.2)+1(0.5)+2(0.3)=11/10~.","ordered");
ask("Reverse the signal preference","Scores 0, 1, 2 have probabilities ~0.2,0.5,0.3~. A light appears with respective probabilities ~4/5,2/5,1/5~. Given a light, give the probability of zero and the conditional mean.",
  signal,start(2,4,1),["8/21","16/21"],"Weight the zero score even though it adds nothing to the numerator of the mean.",
  "The new weights are ~2(4)=8~, ~5(2)=10~ and ~3(1)=3~. The total is 21, so the probability of zero is ~8/21~.",
  "The mean is ~(0(8)+1(10)+2(3))/21=16/21~.","ordered");

section("A reward at the stopping point",undefined,12,[21,22,24,26],
  "Write one reward against each complete terminal path. If a first success ends a game, its path has just one factor. Only a first failure leads to a retry. Merge equal rewards by summing their path probabilities. A cost or loss belongs to the numerical score and may make it negative.",
  ["One extra attempt","An attempt succeeds with probability ~1/2~. After failure a retry succeeds with probability ~1/3~. The rewards are 4 for immediate success, 1 for retry success and −2 for two failures. The path probabilities are ~1/2,1/6,1/3~. The mean reward is ~2+1/6-2/3=3/2~."]);
ask("Complete three terminal paths","A game ends on first success with probability ~2/5~. Otherwise one retry succeeds with chance ~3/5~. Give the probabilities of immediate success, retry success and two failures in order.",
  retry,start(2,3,0),["2/5","9/25","6/25"],"The retry is reached only on a first failure.",
  "Immediate success contributes ~2/5~. A first failure has probability ~3/5~, so retry success contributes ~(3/5)(3/5)=9/25~.",
  "Two failures contribute ~(3/5)(2/5)=6/25~. The three weights are 10, 9, 6 out of 25.","ordered");
ask("A game with a loss","Immediate success has probability ~2/5~ and earns 6 points. After a first failure, one retry succeeds with probability ~3/5~ and earns 2 points. Two failures earn −2. Find the mean reward.",
  retry,start(2,3,0),"66/25","Use the reward on the path where play ends.",
  "The path weights are 10, 9, 6 out of 25 for rewards 6, 2, −2 respectively.",
  "The weighted mean is ~(60+18-12)/25=66/25~. The negative score reduces the mean.");
ask("Equal success rewards","A first attempt succeeds with chance ~2/5~ and ends the game. After a failure, one retry succeeds with probability ~3/5~. Either success earns 4 and two failures earn −1. Give the probability of earning 4 and the expected reward.",
  retry,start(2,3,1),["19/25","14/5"],"Combine the two successful paths.",
  "The probability of earning 4 is ~2/5+(3/5)(3/5)=19/25~. The other ~6/25~ earns −1.",
  "The mean is ~(4(19)-6)/25=70/25=14/5~.","ordered");
ask("A retry given a win","First success has probability ~2/5~ and ends play. After failure a retry has success probability ~3/5~. Either success pays 4. Given a payment of 4, what is the probability a retry was played?",
  retry,start(2,3,1),"9/19","The reward hides which winning path occurred.",
  "A retry win has probability ~(3/5)(3/5)=9/25~. Immediate success contributes ~10/25~.",
  "Among the successful paths the share using a retry is ~(9/25)/(19/25)=9/19~.");
ask("Compute a reward variance","The rewards 4 and −1 have probabilities ~19/25~ and ~6/25~ respectively. Find the second moment and variance of the reward.",
  retry,start(2,3,1),["62/5","114/25"],"The square of the loss is positive.",
  "The second moment is ~(16(19)+1(6))/25=62/5~. The mean is ~(76-6)/25=14/5~.",
  "Subtract the squared mean to obtain ~62/5-196/25=114/25~.","ordered");
ask("Recover the retry chance","First success with chance ~2/5~ earns 6 and ends the game. On failure one retry earns 2 if successful and −2 otherwise. The expected reward is ~66/25~. Find the conditional success probability on the retry.",
  retry,start(2,2,0),"3/5","Write the expected reward after reaching a retry in terms of its success chance q.",
  "The conditional retry mean is ~2q-2(1-q)=4q-2~. Hence ~6(2/5)+(3/5)(4q-2)=66/25~.",
  "Multiply by 25 to get ~60+60q-30=66~, so ~q=36/60=3/5~. This is a valid chance.");
ask("Exclude unplayed trials","A game stops on a first success S or after a second attempt. F denotes a failed attempt. Both success and failure are possible at each reached step. Select every valid complete record.",
  retry,start(2,3,0),"S|FS|FF","A first success needs no later letter.",
  "The record S ends immediately. A first F leads to exactly one further result, giving FS or FF.",
  "SS continues a stopped path. A single F is incomplete because it leaves a retry to play.",["S","FS","FF","SS","F"]);

section("Exit check",undefined,7,[28,29,30],
  "Keep route labels until all reverse questions have been answered. For a new condition, rebuild the distribution using the retained weights. Check that each table sums to one and that the mean lies in its score range. For stopped experiments use only rewards that can actually be earned.",
  ["A signal and a check","Scores 0, 1, 2 have equal original probabilities. A signal has probabilities 0, ~1/2~, 1 respectively. The signal weights are proportional to 0, 1, 2, so the updated mean is ~(1+4)/3=5/3~. It lies between the two possible scores 1 and 2."]);
ask("Final mixture","Choose A with probability ~3/5~, B otherwise. Draw uniformly from A labelled 0, 0, 0, 1, 2 or B labelled 1, 1, 2, 2, 2. Give the probability of score 1 and the variance of the score.",
  mix,start(3,1,3),["7/25","18/25"],"Make a row of three combined weights out of 25.",
  "The A weights are 9, 3, 3 and the B weights are 0, 4, 6. Together they give 9, 7, 9, so the central probability is ~7/25~.",
  "The mean is ~1~ by symmetry. The second moment is ~(7+36)/25=43/25~, giving variance ~43/25-1=18/25~.","ordered");
ask("A lower range","Weights at scores 0 through 3 are 1, 2, 3, 4. Given the score is at most 2, find its second moment and variance.",
  limit,start(2,0,1),["7/3","5/9"],"Use only the first six units of weight.",
  "The second moment is ~(2+4(3))/6=7/3~. The mean is ~(2+6)/6=4/3~.",
  "Hence the conditional variance is ~7/3-16/9=5/9~.","ordered");
ask("A final stopped game","A first success with probability ~3/5~ earns 3 and stops play. On failure a single retry succeeds with probability ~2/5~, earning 1. Two failures earn zero. Find the probability of a positive reward and the mean reward.",
  retry,start(3,2,3),["19/25","49/25"],"Weight the second reward by the chance of reaching the retry.",
  "Immediate success has weight 15 out of 25. A later success adds ~(2/5)(2/5)=4/25~. The chance of a positive reward is ~19/25~.",
  "The mean is ~(3(15)+1(4)+0(6))/25=49/25~.","ordered");

export const s1ConditionalProcessesDeck=assemble(advancedLessons.find(l=>l.id==="s1ConditionalProcesses")!,groups,cards,{model:signal,seed:start(2,1,4)},{
  hook:"A light flashes beside a hidden score. All three scores are still possible. How can the expected score have changed?",
  objective:"Construct distributions from conditional routes, reverse a transfer and recompute moments after an observation or a stopping rule.",
  success:"I can justify the weights of all routes, identify the correct denominator and combine only complete paths.",
  codes:"9709 S1 · 5.4 Discrete random variables · Conditional models",
  homework:"Scores 0 to 3 have weights 1, 2, 3, 4. Find the mean given a positive score. A light has probabilities 0.2, 0.4 and 0.8 at three equally likely scores 0, 1, 2. Find the probability of 2 given the light. First success pays 5 with probability 0.4. After failure a single retry pays 2 with probability 0.6 and zero otherwise. Find the mean reward.",
  examples,notes:[
    ["Source tables","Weight each source row before combining equal scores."],
    ["Transfer","Use the changed destination contents for every sample."],
    ["Restriction","Divide retained weights by the retained total."],
    ["Observation","A signal can reweight every value even if none is excluded."],
    ["Rewards","Label terminal paths first and combine equal rewards afterwards."]
  ]
});
