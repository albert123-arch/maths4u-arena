import {advancedLessons} from "./public-advanced-lessons";
import type {S1InverseApplicationsModel} from "./public-s1-inverse-applications-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1InverseApplicationsModel>();
const solve="s1FindScore",change="s1ChangeScores",entry="s1EntryCost",compare="s1CompareRewards",cut="s1MeanThreshold";
const start=(...v:number[])=>[...v,0];


section("Recover a missing value",undefined,10,[1,2,4],
  "When a score is unknown, keep its probability attached to it. Write the mean as a weighted sum of scores. Subtract the known contributions and divide by the probability of the missing score. Check the score fits the stated range and units. Only then use it to find the second moment and variance.",
  ["A missing prize","Scores 1, 3 and t have probabilities ~1/4,1/2,1/4~ and mean 4. Then ~1/4+3/2+t/4=4~, so ~t=9~. The check is ~(1+6+9)/4=4~. The missing number is a score, so it can exceed one."]);
ask("Find a whole score","A game has possible scores 0, 2 and x, with probabilities ~0.2,0.3,0.5~ respectively. The mean score is ~2.6~. Find x.",
  solve,start(3,0,0),4,"The known contribution is 0.6.",
  "Write ~0(0.2)+2(0.3)+0.5x=2.6~, so ~0.5x=2~.",
  "The missing score is ~x=4~. It is above 2 and gives the required mean.");
ask("Use the recovered score","The values 0, 2 and x have probabilities ~1/5,3/10,1/2~ and mean ~18/5~. Find x, then the second moment.",
  solve,start(5,0,1),[6,"96/5"],"Recover x from the mean before squaring it.",
  "Solve ~3/5+x/2=18/5~ to obtain ~x=6~.",
  "Thus ~E(X^2)=4(3/10)+36(1/2)=96/5~. The probability of the score 6 is still one half.","ordered");
ask("Find the spread","Scores 0, 2 and 6 have probabilities ~0.2,0.3,0.5~. Find the variance.",
  solve,start(6,0,1),"156/25","Calculate the first two moments on the same table.",
  "The mean is ~0.6+3=3.6~ and the second moment is ~1.2+18=19.2~.",
  "The variance is ~19.2-3.6^2=6.24=156/25~.");
ask("Reject a fractional count","A machine releases 0, 2 or x whole counters with probabilities ~0.2,0.3,0.5~. Its reported mean is ~3.2~. Find the implied algebraic value of x to show why the report fails.",
  solve,start(5,0,4),"26/5","The equation may be soluble even when the physical model fails.",
  "Solve ~0.6+0.5x=3.2~. This gives ~x=2.6/0.5=26/5~.",
  "The value is 5.2, which cannot count whole counters. Rounding it would change the reported mean.");
ask("Test the possible targets","The scores are 0, 2 and a whole number x strictly above 2. Their probabilities are ~0.2,0.3,0.5~. Select all possible means.",
  solve,start(7,0,2),"2.6|4.1","Solve for x under each proposed mean.",
  "Use ~x=2(\\mu-0.6)~. The means 1.6, 2.6, 3.2 and 4.1 require scores 2, 4, 5.2 and 7 respectively.",
  "Only 4 and 7 are whole numbers strictly greater than two. Their means are 2.6 and 4.1.",["1.6","2.6","3.2","4.1"]);

section("Change the scores, keep the weights",undefined,11,[6,7,8,10],
  "For ~Y=aX+b~, calculate the new value for each old one. Move the probability with its score, arrange the results in increasing order and combine repeated outputs. If a is negative, the order reverses. Calculate the moments from the new distribution to check what changes.",
  ["A reversed scale","Let X equal 1 or 4 with probabilities ~2/3~ and ~1/3~. With ~Y=7-2X~, the respective outputs are 5 and −1. In increasing order the probabilities are ~1/3~ at −1 and ~2/3~ at 5. Thus ~E(Y)=(-1+10)/3=3~."]);
ask("Keep the original probabilities attached","X takes 1, 3 and 5 with respective probabilities ~0.2,0.5,0.3~. For ~Y=6-2X~, give the possible Y values in increasing order.",
  change,start(-2,6,0),[-4,0,4],"Calculate each image and reverse the order.",
  "The original values 1, 3 and 5 give ~6-2=4~, ~6-6=0~ and ~6-10=-4~.",
  "In increasing order these are −4, 0 and 4. The original largest score has the smallest image.","ordered");
ask("Reorder the weights","For ~P(X=1)=0.2~, ~P(X=3)=0.5~ and ~P(X=5)=0.3~, set ~Y=6-2X~. Give the probabilities at Y equal to −4, 0 and 4, in order.",
  change,start(-2,6,0),["3/10","1/2","1/5"],"Start with the original value that gives −4.",
  "The value 5 gives −4 and keeps probability 0.3. The value 3 gives zero and keeps probability 0.5.",
  "The value 1 gives 4 with probability 0.2. The three probabilities total one.","ordered");
ask("Negative mean, positive variance","Y takes −4, 0 and 4 with probabilities ~0.3,0.5,0.2~ respectively. Find its mean and variance.",
  change,start(-2,6,0),["-2/5","196/25"],"Square the values before weighting for the second moment.",
  "The mean is ~-4(0.3)+4(0.2)=-0.4~. The second moment is ~16(0.3+0.2)=8~.",
  "The variance is ~8-(-0.4)^2=7.84=196/25~.","ordered");
ask("One output for all inputs","A variable X takes 1, 3 or 5. A scoring rule gives ~Y=0X+4~. Give the number of distinct outputs, the mean and the variance.",
  change,start(0,4,0),[1,4,0],"All three input probabilities now sit on one score.",
  "Every input gives 4. The merged probability at 4 is one, so there is a single output and its mean is 4.",
  "The second moment is 16. The variance is ~16-4^2=0~.","ordered");
ask("Stretch and shift","X takes 1, 3 and 5 with probabilities ~0.2,0.5,0.3~. With ~Y=3X-2~, give the mean and variance of Y.",
  change,start(3,-2,0),["38/5","441/25"],"Form the table at 1, 7 and 13.",
  "The new mean is ~0.2+7(0.5)+13(0.3)=7.6~. The second moment is ~0.2+49(0.5)+169(0.3)=75.4~.",
  "Hence the variance is ~75.4-7.6^2=17.64=441/25~.","ordered");

section("Separate the fee from the prize",undefined,10,[11,12,13,15],
  "If a prize is R tokens and entry costs f tokens, the net gain is ~G=R-f~ on every outcome. Zero prize means losing the entry fee. A fair fee makes ~E(G)=0~, so it equals the expected gross prize. Fairness does not imply equal chances of a gain and a loss.",
  ["An unequal fair game","A prize is 8 tokens with chance ~1/4~ and zero otherwise. Its mean is 2, so the fair fee is 2. The gains are 6 and −2. The mean is ~6/4-6/4=0~ even though three quarters of plays lose tokens."]);
ask("List the actual gains","Gross prizes of 0, 3 and 9 tokens have probabilities ~0.5,0.3,0.2~. The fee is 3. Give the net gains corresponding to the three prizes in that order.",
  entry,start(3,0,0),[-3,0,6],"The price is paid on every play.",
  "Subtract 3 from each prize. The zero prize gives a loss of 3 tokens and a prize of 3 breaks even.",
  "The top prize leaves 6 tokens. Thus the gains are −3, 0 and 6 with the same probabilities as before.","ordered");
ask("Gross and net means","A game pays 0, 3 or 9 tokens with probabilities ~0.5,0.3,0.2~. Give the fair fee and the mean gain if the actual fee is 3 tokens.",
  entry,start(3,0,0),["27/10","-3/10"],"Calculate the expected gross prize first.",
  "The mean prize is ~0(0.5)+3(0.3)+9(0.2)=2.7~. A fee of 2.7 makes the expected gain zero.",
  "A fee of 3 gives mean gain ~2.7-3=-0.3~ tokens.","ordered");
ask("A break-even outcome","A game charges 3 tokens and awards 0, 3 or 9 with respective probabilities ~0.5,0.3,0.2~. Give the probabilities of a strict profit and of no loss.",
  entry,start(3,0,0),["1/5","1/2"],"A prize equal to the fee is a tie.",
  "Only a prize of 9 gives a positive gain. Its probability is ~0.2=1/5~.",
  "No loss includes prizes 3 and 9 with probability ~0.3+0.2=1/2~.","ordered");
ask("A fair fee with ties","Prizes of 0, 4 and 10 tokens have probabilities ~0.3,0.5,0.2~. Entry costs 4 tokens. Give the expected gain and the probability of losing tokens.",
  entry,start(4,1,1),[0,"3/10"],"First check whether the mean gross prize equals the cost.",
  "The mean prize is ~4(0.5)+10(0.2)=4~. The expected net gain is therefore zero.",
  "A loss requires the zero prize, with probability ~3/10~. Half the plays break even.","ordered");
ask("Variance in square tokens","A game charges 4 tokens. The net gains are −4, 0 and 6 with probabilities ~0.3,0.5,0.2~. Find the variance of the net gain in square tokens.",
  entry,start(4,1,1),12,"Check the mean before subtracting its square.",
  "The mean is ~-4(0.3)+6(0.2)=0~.",
  "The second moment is ~16(0.3)+36(0.2)=12~. Subtracting zero leaves variance 12.");

section("Compare games using a stated criterion",undefined,10,[16,17,19],
  "Expected gain describes a long-run average. Variance measures squared deviations from the mean. The chance of a loss counts all negative outcomes regardless of their size. These comparisons can point to different choices. Apply the criterion in the question and state the numerical evidence.",
  ["A choice with equal means","Game A gives −2 or 2 equally often. Game B gives −1 with probability ~3/4~ and 3 otherwise. Both have mean zero. Their variances are 4 and 3. B has the smaller variance, but A loses less often, with loss probability ~1/2~ against ~3/4~."]);
ask("Compare expected gains","Game A pays 5 or 7 equally often. Game B pays 4 with probability ~3/4~ and 12 otherwise. Both cost 6. Give the expected net gains for A and B, in order.",
  compare,start(6,0,1),[0,0],"The same fee applies to both games.",
  "Game A gives −1 and 1 equally often, so its mean net gain is zero.",
  "Game B gives −2 with probability ~3/4~ and 6 with probability ~1/4~. Its mean is ~(-6+6)/4=0~.","ordered");
ask("Break a tie by spread","Game A gives net gains −1 or 1 equally often. B gives −2 with probability ~3/4~ and 6 otherwise. Both means are zero. Give the variances of A and B.",
  compare,start(6,0,1),[1,12],"With mean zero the second moment is the variance.",
  "For A both squared values are 1, so the variance is 1.",
  "For B the variance is ~4(3/4)+36(1/4)=12~. A is preferred if the only tie-break is smaller variance.","ordered");
ask("Same variance, different loss chances","A gives −2 with probability ~3/4~ or 6 otherwise. B gives −6 with probability ~1/4~ or 2 otherwise. Give the probabilities of a loss for A and B.",
  compare,start(6,1,2),["3/4","1/4"],"Only strictly negative values count as losses.",
  "The negative score for A is −2, with probability ~3/4~. For B it is −6, with probability ~1/4~.",
  "The mean is zero for each and both variances are 12. A loss is less frequent in B but its size is larger.","ordered");
ask("Two different preferences","A gives −1 or 1 equally often. B gives −6 with probability ~1/4~ or 2 otherwise. Select all true statements.",
  compare,start(6,0,2),"Both have mean zero.|A has smaller variance.|B has a lower chance of loss.","Compare squared deviations and loss frequencies separately.",
  "A has mean zero and variance 1. B has mean ~(-6+6)/4=0~ and variance ~36/4+3(4)/4=12~.",
  "A loses with probability ~1/2~, B with probability ~1/4~. The two criteria therefore favour different games.",
  ["Both have mean zero.","A has smaller variance.","B has a lower chance of loss.","B has smaller variance."]);
ask("Change the fee","Game A awards 5 or 7 equally often. Game B awards 4 with probability ~3/4~ and 12 otherwise. Both now cost 5 tokens. Give the common expected net gain and the probability of a strict loss in A.",
  compare,start(5,0,1),[1,0],"Each gross mean is 6, but a prize of 5 exactly covers the cost.",
  "The gross means are ~(5+7)/2=6~ and ~(3(4)+12)/4=6~. Deduct 5 to get mean gain 1 in each.",
  "A gives gains 0 or 2. Neither is negative, so its loss probability is zero.","ordered");

section("Use the mean as a threshold",undefined,12,[21,22,24,26],
  "In an event such as ~X>E(X)~, first calculate the exact mean from the table. Then compare each possible score with it and add only the probabilities that qualify. If the mean equals a possible score, changing a strict sign to an inclusive sign can change the answer. Moving probability between scores also moves the mean.",
  ["A threshold at a score","The scores 0, 2 and 4 have probabilities ~1/4,1/2,1/4~. The mean is 2. Only 4 exceeds the mean, so ~P(X>E(X))=1/4~. Including equality adds the mass at 2, giving ~3/4~."]);
ask("A threshold between scores","Scores −1, 2 and 4 have probabilities ~0.2,0.6,0.2~. Give the mean and then the probability of exceeding the mean.",
  cut,start(2,0,0),["9/5","4/5"],"Do not round the mean to a score before comparing.",
  "The mean is ~-0.2+1.2+0.8=1.8~.",
  "Both 2 and 4 exceed 1.8. Add their probabilities to obtain ~0.6+0.2=4/5~.","ordered");
ask("A threshold exactly on a score","X takes −1, 2 and 4 with probabilities ~0.2,0.5,0.3~. Give ~P(X>E(X))~ and ~P(X\\ge E(X))~.",
  cut,start(3,0,0),["3/10","4/5"],"Look for an outcome at the exact mean.",
  "The mean is ~-0.2+1+1.2=2~. Only 4 is strictly larger, giving ~3/10~.",
  "Including equality adds the probability at 2, giving ~0.5+0.3=4/5~.","ordered");
ask("Change a weight","X takes −1, 2 and 4 with probabilities ~0.2,0.4,0.4~. Give its mean and the probability of a value below the mean.",
  cut,start(4,0,2),["11/5","3/5"],"Compute the mean before selecting the scores.",
  "The mean is ~-0.2+0.8+1.6=2.2~.",
  "Both −1 and 2 lie below 2.2. Their combined probability is ~0.2+0.4=3/5~.","ordered");
ask("Solve for the crossing","The probabilities of −1, 2 and 4 are ~0.2,0.8-q,q~. Find the value of q for which the mean equals the middle score.",
  cut,start(2,0,3),"3/10","Write the mean in terms of the high-score probability.",
  "The mean simplifies to ~-0.2+2(0.8-q)+4q=1.4+2q~.",
  "Setting this equal to 2 gives ~2q=0.6~, hence ~q=0.3~. The middle probability is then 0.5.");
ask("Find the probability at the mean","The values −1, 2 and 4 have probabilities ~0.2,0.5,0.3~. Find the probability that the score equals its expectation and then the variance.",
  cut,start(3,0,3),["1/2",3],"Use the probability attached to the score equal to the mean.",
  "The mean is ~-0.2+1+1.2=2~. The probability of exactly 2 is ~1/2~.",
  "The second moment is ~0.2+4(0.5)+16(0.3)=7~. The variance is ~7-4=3~.","ordered");
ask("Why can the chance fall?","A distribution on −1, 2 and 4 changes from probabilities ~0.2,0.6,0.2~ to ~0.2,0.5,0.3~. By how much does the probability of being strictly above the mean fall?",
  cut,start(3,0,0),"1/2","The cutoff moves when mass moves to the largest score.",
  "The first mean is ~1.8~, so scores 2 and 4 qualify with combined probability 0.8. The new mean is exactly 2.",
  "Now only 4 qualifies with probability 0.3. The fall is ~0.8-0.3=0.5~.");
ask("A second scoring system","Values 0, 2 and 6 have probabilities ~0.2,0.5,0.3~. Find the probability of exceeding the mean and the probability of equalling it.",
  cut,start(3,1,0),["3/10",0],"The mean need not be an available score.",
  "The mean is ~0+1+1.8=2.8~. Only the score 6 exceeds this, with probability ~3/10~.",
  "No score equals 2.8, so the second probability is zero.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Check what is unknown, reconstruct the table and state the decision criterion. Use the units of the score for its mean and squared units for variance. For gains, subtract the fee on every path. For a probability comparison, use the exact threshold.",
  ["A mean without a likely win","A net reward is −1 on four outcomes and 9 on one of five equally likely outcomes. The mean is ~(-4+9)/5=1~ token. A loss still occurs with probability ~4/5~. The positive mean describes many plays."]);
ask("An inverse check","A score takes 0, 2 and x with probabilities ~0.1,0.6,0.3~. Its expectation is 3.6. Find x and the probability that the score exceeds its mean.",
  solve,start(7,1,1),[8,"3/10"],"Only a sufficiently large final score can raise the mean above two.",
  "Solve ~1.2+0.3x=3.6~, giving ~x=8~. This is a whole score greater than 2.",
  "Only 8 exceeds 3.6. Its probability is ~0.3=3/10~.","ordered");
ask("A final cost comparison","Gross rewards 0, 3 and 9 have probabilities ~0.5,0.3,0.2~. A player pays 2 tokens per play. Find the expected gain and the probability of a loss.",
  entry,start(2,0,0),["7/10","1/2"],"List the three net outcomes.",
  "The gains are −2, 1 and 7. The mean is ~-2(0.5)+1(0.3)+7(0.2)=0.7~.",
  "The loss occurs only at the zero prize, with probability ~1/2~.","ordered");
ask("A larger mean and a larger spread","Game A gives −1 or 1 equally often. Game B gives −2 or 4 equally often. Give the mean and variance of B, then the amount by which its variance exceeds that of A.",
  compare,start(6,0,3),[1,9,8],"Calculate each variance about its own mean.",
  "B has mean ~(-2+4)/2=1~. Its squared deviations from 1 are both 9, so its variance is 9.",
  "A has mean zero and variance 1. The variance difference is ~9-1=8~. Choosing solely by mean would favour B.","ordered");

export const s1InverseApplicationsDeck=assemble(advancedLessons.find(l=>l.id==="s1InverseApplications")!,groups,cards,{model:compare,seed:start(6,0,2)},{
  hook:"One game loses less often, but its losses are larger. If both games have mean zero, what information would help you choose?",
  objective:"Recover missing scores, rebuild transformed tables and use expectation, variance and loss probabilities to compare reward rules.",
  success:"I can check a recovered score against its context, price a fair game and justify a choice using a stated criterion.",
  codes:"9709 S1 · 5.4 Discrete random variables · Rewards and decisions",
  homework:"Scores 0, 2 and x have probabilities 0.4, 0.4, 0.2 and mean 2.6. Find x. Prizes 0, 2 and 8 have probabilities 0.4, 0.3, 0.3. Find the fair fee. For scores −1, 2 and 4 with probabilities 0.2, 0.2, 0.6 find the probability of a result strictly above the mean.",
  examples,notes:[
    ["Unknown score","Keep the given probability attached to the unknown value."],
    ["Transformation","Reorder values with their probabilities. Merge identical outputs."],
    ["Fair fee","Set the charge equal to the expected gross prize."],
    ["Decision","Specify whether the criterion is mean, variance or loss probability."],
    ["Threshold","Calculate the exact mean before testing each value."]
  ]
});
