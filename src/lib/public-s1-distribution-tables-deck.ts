import {advancedLessons} from "./public-advanced-lessons";
import type {S1DistributionTablesModel} from "./public-s1-distribution-tables-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1DistributionTablesModel>();
const groupsLab="s1MassGroups",verify="s1CheckMass",balance="s1MeanBalance",match="s1MomentCards",recover="s1TwoUnknowns";
const start=(...v:number[])=>[...v,0];


section("From outcomes to a distribution",undefined,10,[1,2,4],
  "A random variable attaches a number to each outcome of a chance experiment. A discrete variable has separate possible values. Use capital ~X~ for the variable and lower-case ~x~ for a value. A probability distribution lists the values and their probabilities ~P(X=x)~. Combine all outcomes giving the same value before adding probabilities for an event.",
  ["Three scores from six faces","A fair cube has labels 0, 0, 0, 2, 2, 5. The score X has probabilities ~3/6,2/6,1/6~ at 0, 2, 5 respectively. The probability ~P(X>1)~ is ~2/6+1/6=1/2~. The three scores are not equally likely."]);
ask("Count scores and outcomes","Eight equally likely tickets show scores −2, −2, 0, 1, 1, 1, 3, 4. Let X be the score drawn. Give the number of distinct possible values, then the probability that X equals 1.",
  groupsLab,start(1,0,1),[5,"3/8"],"List each score once, then count the tickets showing 1.",
  "The distinct scores are −2, 0, 1, 3 and 4, giving five possible values.",
  "Three of the eight tickets show 1. The probability is ~3/8~, even though the distribution has five columns.","ordered");
ask("Read the endpoints","One ticket is chosen uniformly from scores −2, −2, 0, 1, 1, 1, 3, 4. Find ~P(-2<X\\le1)~ and ~P(X\\ge3)~, in order.",
  groupsLab,start(1,0,0),["1/2","1/4"],"Check the strict inequality at the lower endpoint.",
  "The first interval includes the single 0 and three 1s. It excludes both −2s, giving ~4/8=1/2~.",
  "Scores 3 and 4 each occur once, so the second probability is ~2/8=1/4~.","ordered");
ask("A missing score","Eight equal sectors on a spinner read −1, 0, 0, 0, 2, 2, 4, 4. For the score X, give ~P(X=1)~ and ~P(X<2)~.",
  groupsLab,start(1,1,1),[0,"1/2"],"A number between two possible scores need not occur.",
  "No sector has label 1, so ~P(X=1)=0~.",
  "One −1 and three zeros give four sectors below 2. Thus ~P(X<2)=4/8=1/2~.","ordered");
ask("Group the signs","A random ticket from eight equal tickets has score −2, −1, −1, 1, 2, 3, 3 or 4. Let ~Y=|X|~ be the magnitude of the score. Find ~P(Y=1)~ and ~P(Y=2)~.",
  groupsLab,start(1,2,1),["3/8","1/4"],"Two different original signs can give the same magnitude.",
  "The two −1 tickets and one 1 ticket give ~Y=1~, with probability ~3/8~.",
  "The −2 and 2 tickets give ~Y=2~, with probability ~2/8=1/4~.","ordered");
ask("Predict a frequency","In a pack of eight tickets, three have score 1. A ticket is drawn uniformly, returned and the pack remixed each time. In 240 draws, what is the expected number of scores equal to 1?",
  groupsLab,start(1,0,1),90,"Use the number of trials times the probability per trial.",
  "The probability is ~3/8~ each time because the pack is restored.",
  "The expected count is ~240(3/8)=90~. An observed count in a particular run may be different.");

section("Check both rules",undefined,11,[6,7,8,10],
  "The probabilities must satisfy ~0\\le P(X=x)\\le1~ for every entry and ~\\sum_x P(X=x)=1~. A negative score may represent a loss. A negative probability is impossible. If entries are given as weights, divide by their total to normalise them.",
  ["A missing weight","The values −3, 0 and 6 have probabilities ~2k,3k,5k~. Since ~10k=1~, we have ~k=1/10~. The probabilities are ~1/5,3/10,1/2~. They lie between zero and one and add to one."]);
ask("Fill the centre","A variable takes only −1, 0 and 2. The probabilities at −1 and 2 are ~3/10~ and ~2/5~ respectively. Find the probability at 0.",
  verify,start(2,3,2),"3/10","Subtract both known probabilities from one.",
  "The endpoints account for ~3/10+4/10=7/10~.",
  "The remaining mass is ~1-7/10=3/10~. All three entries are valid.");
ask("A misleading total","The proposed probabilities at −1, 0 and 2 are ~0.3,0.8,q~. What value of q gives total probability one? Enter its signed value even if the table fails.",
  verify,start(8,3,0),"-1/10","Separate solving the sum equation from accepting the table.",
  "The equation ~0.3+0.8+q=1~ gives ~q=-0.1=-1/10~.",
  "The total is one, but the final entry is negative. No valid distribution has these two stated probabilities.");
ask("Pick every valid row","Each proposed row lists the probabilities of −1, 0 and 2, in that order. Select every valid distribution.",
  verify,start(4,2,2),"0.2, 0.4, 0.4|0.6, 0, 0.4","Check the sum and the bounds separately.",
  "The rows starting with 0.2 and 0.6 contain entries between zero and one with total one. A zero entry is allowed.",
  "The row starting with 0.3 has a negative entry even though its total is one. The remaining row totals only 0.9.",
  ["0.2, 0.4, 0.4","0.3, 0.8, −0.1","0.6, 0, 0.4","0.1, 0.2, 0.6"]);
ask("Turn weights into probabilities","The scores −1, 0 and 2 have respective probabilities ~2k,5k,3k~. Give k and the probability of a non-negative score.",
  verify,start(5,2,0),["1/10","4/5"],"Normalise first. Include the score zero.",
  "The total gives ~10k=1~, so ~k=1/10~. All entries are non-negative.",
  "The event contains scores 0 and 2. Its probability is ~5k+3k=8/10=4/5~.","ordered");
ask("A range of possible parameters","A probability table for three scores has entries ~a,2a,1-3a~. Give the smallest and largest possible values of a, in order.",
  verify,start(3,2,0),[0,"1/3"],"The sum is fixed. Apply the entry restrictions.",
  "The first two entries require ~a\\ge0~. The third requires ~1-3a\\ge0~, so ~a\\le1/3~.",
  "Throughout this interval all entries are non-negative and sum to one. Both endpoints are allowed.","ordered");

section("Interpret the mean",undefined,10,[11,12,13,15],
  "The expectation ~E(X)=\\sum_x xP(X=x)~ is a weighted mean. It describes the long-run average over comparable repetitions. A likely single result is a different idea. The mean need not be an attainable score. Translate every value by the same amount and the mean moves by that amount.",
  ["A game with a loss","A game pays −2 with probability ~1/4~, 0 with probability ~1/2~ and 5 with probability ~1/4~. The mean is ~(-2)(1/4)+0+5(1/4)=3/4~. Although zero is the most likely result, the expected gain is positive."]);
ask("Find the balance point","Scores −2, 1 and 4 have probabilities ~1/5,1/2,3/10~. Find the expected score.",
  balance,start(2,3,0),"13/10","Multiply each signed score by its own probability.",
  "The three contributions are ~-4/10,5/10,12/10~.",
  "Add to obtain ~E(X)=13/10~. This lies between −2 and 4 even though it cannot be scored on a single play.");
ask("Most likely and average","A game scores −2, 1 or 4 with respective probabilities 0.2, 0.5 and 0.3. Give the most likely score and the expected total score in 40 identical plays.",
  balance,start(2,3,0),[1,52],"Use the tallest mass for the first part, then weight all three scores.",
  "The largest probability is 0.5 at score 1. The expected score per play is ~-0.4+0.5+1.2=1.3~.",
  "The expected total is ~40(1.3)=52~. This total is an average prediction.","ordered");
ask("Shift every outcome","The probabilities of −2, 1 and 4 are ~0.2,0.5,0.3~. A bonus of 2 is added to every score. Find the new mean.",
  balance,start(2,3,2),"33/10","Move the scores, keeping their probabilities.",
  "The scores become 0, 3 and 6. The new contributions are ~0,1.5,1.8~.",
  "The sum is ~3.3=33/10~, exactly 2 above the original mean ~1.3~.");
ask("Same centre, different weights","A variable takes values −2, 1 and 4 with probabilities ~q,1-2q,q~. Find the mean for every valid q.",
  balance,start(4,4,0),1,"The outer scores are equally far from 1.",
  "Expand ~E(X)=-2q+1(1-2q)+4q~.",
  "The terms in q cancel, leaving 1 for every ~0\\le q\\le1/2~.");
ask("Set a fair entry cost","A stall pays 0, 3 or 6 tokens with probabilities ~0.3,0.5,0.2~. What entry cost, in tokens, makes the expected net gain zero? Fractional tokens are allowed.",
  balance,start(3,2,2),"27/10","Expected gain equals expected payout minus the fixed cost.",
  "The expected payout is ~0(0.3)+3(0.5)+6(0.2)=2.7~.",
  "If the cost is ~c~, solve ~2.7-c=0~. The fair cost is ~27/10~ tokens.");

section("Match the mean and variance",undefined,10,[16,17,19],
  "Calculate the second moment ~E(X^2)=\\sum_x x^2P(X=x)~ by squaring each value before weighting it. Then ~\\operatorname{Var}(X)=E(X^2)-[E(X)]^2~. Variance measures spread in squared units. Standard deviation is the non-negative square root of variance. Equal means need not give equal variances.",
  ["Two matching cards","A fair choice between −2 and 2 has mean zero and second moment 4. Its variance is 4. A fair choice between −1 and 1 also has mean zero but variance 1. The mean alone cannot decide which card belongs to which table."]);
ask("Match a symmetric table","The probabilities at −1, 0 and 1 are ~1/4,1/2,1/4~. Give the mean and variance in order.",
  match,start(0,0,1),[0,"1/2"],"Equal outer weights balance at zero.",
  "The mean is ~-1/4+0+1/4=0~. The second moment is ~1/4+0+1/4=1/2~.",
  "Subtract the squared mean to get ~1/2-0^2=1/2~.","ordered");
ask("Move mass to the ends","For scores −1, 0 and 1 the probabilities are ~1/2,0,1/2~. Which card gives the mean followed by the variance?",
  match,start(2,1,1),"0 and 1","Both possible scores have square one.",
  "The mean is ~(-1)/2+1/2=0~. The second moment is 1.",
  "The variance is ~1-0^2=1~. A zero mean does not imply zero spread.",["0 and 0","0 and 1/2","0 and 1","1 and 1"]);
ask("A non-zero mean","The values −1, 0 and 1 have probabilities ~1/4,1/4,1/2~. Give the second moment and the variance.",
  match,start(1,4,1),["3/4","11/16"],"Keep the mean exact until you square it.",
  "The mean is ~-1/4+1/2=1/4~. The second moment is ~1/4+1/2=3/4~.",
  "The variance is ~3/4-(1/4)^2=12/16-1/16=11/16~.","ordered");
ask("Scale the scores","A table assigns probabilities ~1/4,1/2,1/4~ to −3, 0 and 3. Give the variance, then the factor by which it exceeds the variance for −1, 0 and 1 with those same probabilities.",
  match,start(2,0,3),["9/2",9],"The mean is zero in each table.",
  "For the larger scores ~E(X^2)=9/4+9/4=9/2~, so the variance is ~9/2~.",
  "For the smaller scores the variance is ~1/2~. The ratio is ~9~, the square of the score scale factor.","ordered");
ask("From spread to standard deviation","A distance takes values 0 or 2 metres with equal probabilities. Give the variance in square metres and the standard deviation in metres.",
  match,start(0,2,2),[1,1],"The mean distance is one metre.",
  "The second moment is ~(0^2+2^2)/2=2~. The variance is ~2-1^2=1~ square metre.",
  "Its non-negative square root is 1 metre.","ordered");

section("Recover missing entries",undefined,12,[21,22,24,26],
  "With two unknown probabilities use two independent equations. Total probability gives one. The mean or second moment can provide another. If the mean and variance are given, use ~E(X^2)=\\operatorname{Var}(X)+[E(X)]^2~. After solving, check the entries, their sum and the supplied moments.",
  ["A linked pair","Scores 0, 1, 3 have probabilities ~a,1/2,b~ and mean ~11/10~. The mean gives ~1/2+3b=11/10~, hence ~b=1/5~. From ~a+b=1/2~ we get ~a=3/10~. These probabilities are non-negative and restore the stated mean."]);
ask("Use a zero score","Scores 0, 2 and 5 have probabilities ~a,3/10,b~ with mean ~8/5~. Give a and b in that order.",
  recover,start(3,3,1),["1/2","1/5"],"The zero score removes a from the mean equation.",
  "The mean gives ~2(3/10)+5b=8/5~, hence ~5b=1~ and ~b=1/5~.",
  "Use the sum to get ~a=1-3/10-1/5=1/2~. Substitution gives ~0.6+1=1.6~.","ordered");
ask("Between rail marks","A variable has values 0, 2, 5 with probabilities ~a,1/5,b~. Its mean is ~13/5~. Find a and b exactly.",
  recover,start(4,2,3),["9/25","11/25"],"The rail tests tenths. The exact answer may lie between adjacent settings.",
  "The mean implies ~2/5+5b=13/5~, so ~b=11/25~.",
  "Then ~a=1-1/5-11/25=9/25~. The probabilities total one and give ~2/5+11/5=13/5~.","ordered");
ask("Use a second moment","Scores 0, 2 and 5 have probabilities ~a,3/10,b~. The second moment is ~31/5~. Give b and then the mean.",
  recover,start(5,3,1),["1/5","8/5"],"The final score contributes 25 times b to the second moment.",
  "Solve ~4(3/10)+25b=31/5~. This gives ~25b=5~ and ~b=1/5~, leaving ~a=1/2~.",
  "The mean is ~2(3/10)+5(1/5)=8/5~. The moment check is ~6/5+5=31/5~.","ordered");
ask("An impossible average","Scores 0, 2 and 5 have probabilities ~a,3/10,b~. The claimed mean is ~21/5~. Find the implied values of a and b, including any sign, to test the claim.",
  recover,start(0,3,5),["-1/50","18/25"],"Even putting every remaining unit of mass at 5 sets an upper limit.",
  "The mean equation ~3/5+5b=21/5~ gives ~b=18/25~. This exceeds the available ~7/10~.",
  "Therefore ~a=7/10-18/25=-1/50~. A negative probability makes the claimed table impossible.","ordered");
ask("Recover the second moment first","A random variable has mean ~8/5~ and variance ~91/25~. What is its second moment?",
  recover,start(5,3,1),"31/5","Rearrange the variance formula.",
  "The square of the mean is ~64/25~.",
  "Add this to the variance to obtain ~E(X^2)=91/25+64/25=155/25=31/5~.");
ask("Two moments, three cells","X takes only 0, 2 or 5. Its mean is ~8/5~ and its variance is ~91/25~. Give the probabilities at 0, 2 and 5, in that order.",
  recover,start(4,2,1),["1/2","3/10","1/5"],"Find the second moment. Eliminate the probability at 2 by subtracting twice the mean equation.",
  "Write b and c for the probabilities at 2 and 5. We have ~2b+5c=8/5~ and ~4b+25c=91/25+64/25=31/5~.",
  "Subtract twice the first equation to get ~15c=3~, so ~c=1/5~. Then ~b=3/10~ and the remaining probability is ~1/2~. These give the required moments.","ordered");
ask("A bound from the middle mass","A variable takes values 0, 2 and 5 with probability ~1/5~ at 2. Find the smallest and largest possible means if the other two probabilities may be zero.",
  recover,start(0,2,4),["2/5","22/5"],"Move all remaining mass to one end at a time.",
  "The fixed contribution is ~2(1/5)=2/5~. Placing all ~4/5~ of the remaining probability at zero gives this minimum.",
  "Placing it at 5 adds ~5(4/5)=4~, so the maximum is ~22/5~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Read the event from the values, validate the probabilities and keep the first two moments separate. A negative score is possible. A negative variance signals an error. Check reconstructed entries by substitution before interpreting the model.",
  ["A fast check","A score has mean 3 and second moment 8 according to a report. The implied variance is ~8-3^2=-1~. This cannot describe a distribution, since a weighted average of squared deviations is non-negative."]);
ask("A final signed table","The scores −2, 1 and 4 occur with probabilities ~1/5,1/2,3/10~. Find the second moment and then the variance.",
  balance,start(2,3,0),["61/10","441/100"],"Square the values, including the negative one, before weighting.",
  "The mean is ~-0.4+0.5+1.2=1.3~. The second moment is ~4(0.2)+1(0.5)+16(0.3)=6.1~.",
  "The variance is ~6.1-1.3^2=4.41=441/100~.","ordered");
ask("A final normalisation","Values −1, 0 and 2 have probabilities ~3k,2k,5k~. Find k, then the mean.",
  verify,start(2,3,0),["1/10","7/10"],"Normalise before calculating the signed contributions.",
  "From ~10k=1~ obtain ~k=1/10~. The probabilities are 0.3, 0.2 and 0.5.",
  "The mean is ~(-1)(0.3)+0(0.2)+2(0.5)=0.7=7/10~.","ordered");
ask("Complete the table from the mean","A variable takes 0, 2 and 5 with probabilities ~a,3/10,b~. The mean is ~21/10~. Give a and b, then the second moment.",
  recover,start(5,3,2),["2/5","3/10","87/10"],"Solve for the probability at 5 before using the total.",
  "The mean gives ~0.6+5b=2.1~, so ~b=0.3~. The other missing entry is ~a=1-0.3-0.3=0.4~.",
  "Check the sum, then calculate ~E(X^2)=4(0.3)+25(0.3)=8.7=87/10~.","ordered");

export const s1DistributionTablesDeck=assemble(advancedLessons.find(l=>l.id==="s1DistributionTables")!,groups,cards,{model:match,seed:start(2,1,1)},{
  hook:"Two games both have mean zero. How could one give mostly zero scores while the other never gives zero?",
  objective:"Build a discrete probability table, calculate and interpret its moments and recover missing probabilities from independent conditions.",
  success:"I can test a distribution, match a table to its mean and variance, and reject an impossible solution.",
  codes:"9709 S1 · 5.4 Discrete random variables · Probability tables and moments",
  homework:"For eight equally likely scores −2, −2, 0, 1, 1, 1, 3, 4 find the mean. For scores −2, 0 and 2 with probabilities one quarter, one half and one quarter find the variance. For scores 0, 2 and 5 with probability 0.2 at 2 and mean 1.6 find both missing probabilities.",
  examples,notes:[
    ["Distribution","Group outcomes giving the same numerical value."],
    ["Validity","Every probability lies in the closed interval from zero to one. Their sum is one."],
    ["Mean","Use ~E(X)=\\sum_x xP(X=x)~."],
    ["Variance","Use ~E(X^2)-[E(X)]^2~. Standard deviation is the square root."],
    ["Missing entries","Use independent equations and check every reconstructed probability."]
  ]
});
