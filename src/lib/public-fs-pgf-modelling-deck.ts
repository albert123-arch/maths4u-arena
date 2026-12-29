import {advancedLessons} from "./public-advanced-lessons";
import type {FSPgfModellingModel} from "./public-fs-pgf-modelling-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSPgfModellingModel>();
const a="fsPgfAlternate",b="fsPgfLimit",c="fsPgfSelect",d="fsPgfConditional",e="fsPgfScannerTotal";
const start=(...v:number[])=>[...v,0];

section("Restart a cycle only after two failures",undefined,10,[1,2,4],
  "Define T as the attempt on which the first success occurs. Independent attempts alternate between scanner A, which succeeds with probability ~1/2~, and B, which succeeds with probability ~3/4~. With A first, success on the first or second attempt contributes ~t/2+3t^2/8~. Two failures spend two attempts and restart the same process, contributing ~t^2G(t)/8~.",
  ["Solve a restart equation","Rearranging ~G(t)=t/2+3t^2/8+t^2G(t)/8~ gives ~G(t)=(4t+3t^2)/(8-t^2)~. Its value at one is one. The third power comes from two failures followed by A succeeding, with probability ~(1/8)(1/2)=1/16~."]);
ask("Find the restart probability","Scanners A and B alternate independently with success probabilities ~1/2~ and ~3/4~. Starting with A, what is the chance of needing a third attempt?",
  a,start(3,0),"1/8","Both scanners must fail once.",
  "A fails with probability ~1/2~ and B with probability ~1/4~.",
  "Their product is ~1/8~.");
ask("Finish in the first cycle","Scanner A succeeds with probability ~1/2~ and scanner B with probability ~3/4~. A is tried first and B independently if needed. Find the probability of finishing on attempt two.",
  a,start(2,0),"3/8","Fail on A before trying B.",
  "A fails with probability ~1/2~.",
  "Then B succeeds with probability ~3/4~, giving ~3/8~ overall.");
ask("Wait for two full restarts","For the first success time with PGF ~(4t+3t^2)/(8-t^2)~, find ~P(T=5)~.",
  a,start(5,0),"1/128","Use the odd numerator term and two restarts.",
  "The first success term is ~t/2~. Each restart multiplies by ~t^2/8~.",
  "The coefficient at five is ~(1/2)(1/8)^2=1/128~.");
ask("Use a derivative without a quotient","For ~G(t)=t/2+3t^2/8+t^2G(t)/8~, determine the expected wait.",
  a,start(3,0),"12/7","Differentiate both sides using the product rule.",
  "At one, ~G'(1)=1/2+3/4+2/8+G'(1)/8~ because ~G(1)=1~.",
  "Hence ~7G'(1)/8=3/2~ and the mean is ~12/7~.");
ask("Let the faster scanner start","Independent attempts alternate between scanners with success probabilities ~3/4~ then ~1/2~, repeating until success. Find the mean wait.",
  a,start(3,1),"10/7","The first attempt is certain. The second is needed with probability one quarter.",
  "The mean m satisfies ~m=1+1/4+(1/8)m~ because two failures restart the cycle.",
  "Solving gives ~m=(5/4)(8/7)=10/7~.");

section("Distinguish a limit from a condition",undefined,10,[6,7,9,10],
  "On independent attempts with success probability one half, let T be the first success time. If we stop after n attempts regardless of success, ~L=\\min(T,n)~. For ~k<n~ keep the usual probabilities. The last mass is ~P(T\\ge n)~. Conditioning instead on ~T\\le n~ discards unsuccessful runs and normalises the survivors.",
  ["Four attempts at most","For ~L=\\min(T,4)~, the probabilities at 1, 2, 3 and 4 are ~1/2,1/4,1/8,1/8~. Thus ~G_L(t)=(4t+2t^2+t^3+t^4)/8~. Conditional on success by attempt four, the probability of finishing at four is instead ~(1/16)/(15/16)=1/15~."]);
ask("Reach the forced stop","A machine attempts an independent fair test until success or until it has run four tests. Find the probability it runs all four.",
  b,start(4,0),"1/8","The fourth test can succeed or fail.",
  "The first three tests must all fail.",
  "Their joint probability is ~(1/2)^3=1/8~.");
ask("Keep the final failures","A run stops at the first success or after four trials. Independent trials succeed with probability one half. What share of all runs reaches the limit and still has no success?",
  b,start(4,0),"1/16","All four results must be failures.",
  "The first three failures get the run to the fourth trial.",
  "One further failure gives probability ~(1/2)^4=1/16~.");
ask("Condition on meeting the deadline","Independent fair trials continue to the first success T. Given ~T\\le4~, calculate ~P(T=4\\mid T\\le4)~.",
  b,start(4,1),"1/15","Use the probability of success by trial four as the denominator.",
  "The numerator is ~1/16~ and the denominator is ~1-1/16=15/16~.",
  "The quotient is ~1/15~.");
ask("Calculate the capped mean","A run length has PGF ~(4t+2t^2+t^3+t^4)/8~. Find the expected length.",
  b,start(4,0),"15/8","Differentiate before substituting one.",
  "The numerator of the derivative is ~4+4t+3t^2+4t^3~.",
  "At one the result is ~15/8~.");
ask("Calculate the conditional mean","A first success time has probabilities ~2^{-k}~ at positive integers k. Find its mean given that it is at most four.",
  b,start(4,1),"26/15","Normalise the first four terms.",
  "The conditional weights at 1, 2, 3 and 4 are ~8,4,2,1~ out of 15.",
  "The weighted sum is ~(8+8+6+4)/15=26/15~.");

section("Choose a source or add the outputs",undefined,11,[11,12,14,15],
  "A selector uses source A with probability w and B otherwise, independently of the source outputs. If their PGFs are A and B, the selected output has PGF ~wA(t)+(1-w)B(t)~. If instead we use both independent sources and add their outputs, the PGF is ~A(t)B(t)~. Distinguish these experiments before expanding.",
  ["A token selector","Let ~A(t)=(1+3t^2)/4~ and ~B(t)=(1+t)/2~. Choose A with probability ~3/8~. Only A can produce two tokens, giving ~P(X=2)=(3/8)(3/4)=9/32~. Adding both independent outputs could even produce three tokens, with probability ~3/8~."]);
ask("Identify the mechanism","A machine randomly selects one of two token sources. Which rule gives the PGF for its output when the selection is independent of both source outputs?",
  c,start(3,0),"Take a weighted sum of the two PGFs","The two choices are mutually exclusive.",
  "Condition on the source that is selected.",
  "Weight each PGF by the selection probability, then add.",["Multiply the two PGFs","Take a weighted sum of the two PGFs","Square the first PGF","Add both PGFs with unit weights"]);
ask("Read an exclusive outcome","Choose A with probability ~3/8~ and B otherwise. Source A gives two tokens with probability ~3/4~ and zero otherwise. B gives zero or one. The selector is independent. Find the probability of two tokens.",
  c,start(3,0),"9/32","Which source can produce two tokens?",
  "Only A can. First it must be chosen.",
  "Multiplying the selection and conditional probabilities gives ~(3/8)(3/4)=9/32~.");
ask("Calculate a mixture mean","An independent selector chooses a source of mean 1.5 with probability ~3/8~ and a source of mean 0.5 otherwise. Find the expected output.",
  c,start(3,0),"7/8","Differentiate the weighted sum at one.",
  "The mean is ~(3/8)(3/2)+(5/8)(1/2)~.",
  "This equals ~14/16=7/8~.");
ask("Change to simultaneous operation","Independent sources have PGFs ~(1+3t^2)/4~ and ~(1+t)/2~. They both operate. Find the probability of a combined total of three.",
  c,start(3,1),"3/8","The total now uses the product of the functions.",
  "Only the terms at two and one combine to give three.",
  "The coefficient is ~(3/4)(1/2)=3/8~.");
ask("Recover the selector setting","A machine uses source A with probability w and B otherwise. Only A can give two tokens, doing so with conditional probability ~3/4~. The overall probability of two is ~9/16~. Find w.",
  c,start(6,0),"3/4","Express the probability of two in terms of w.",
  "The required equation is ~3w/4=9/16~.",
  "Dividing by ~3/4~ gives ~w=3/4~.");

section("Condition on a pattern of exponents",undefined,10,[16,17,19],
  "Let ~P(T=k)=2^{-k}~ for ~k\\ge1~. Retaining only odd powers gives ~t/2+t^3/8+\\cdots~. This is a geometric series with ratio ~t^2/4~. The retained probability at one is ~2/3~. Divide the retained series by that probability to obtain the conditional PGF.",
  ["Odd first success","The odd-power series sums to ~2t/(4-t^2)~. Dividing by ~2/3~ gives ~3t/(4-t^2)~. Its first term has coefficient ~3/4~ and its cubic term has coefficient ~3/16~. The function equals one at one."]);
ask("Find the retained mass","For ~P(T=k)=2^{-k}~ at positive integers, find the probability that T is odd.",
  d,start(3,0),"2/3","List the first, third and fifth probabilities.",
  "The series starts at ~1/2~ and has ratio ~1/4~.",
  "Its sum is ~(1/2)/(1-1/4)=2/3~.");
ask("Renormalise a selected coefficient","The first success T in independent fair trials is known to occur on an odd trial. Find the conditional probability that it occurs on trial three.",
  d,start(3,0),"3/16","The original probability at three is one eighth.",
  "The total odd mass is ~2/3~.",
  "Divide ~1/8~ by ~2/3~ to get ~3/16~.");
ask("Switch to even waits","A count T has probabilities ~2^{-k}~ at positive integers k. Calculate ~P(T=2\\mid T\\text{ even})~.",
  d,start(2,1),"3/4","Sum the even-indexed geometric progression.",
  "The even mass is ~(1/4)/(1-1/4)=1/3~.",
  "The conditional probability is ~(1/4)/(1/3)=3/4~.");
ask("Check an even-power PGF","An even wait has conditional PGF ~3t^2/(4-t^2)~. Find the probability of four trials.",
  d,start(4,1),"3/16","Expand the reciprocal in steps of two powers.",
  "The first coefficient is ~3/4~ at power two.",
  "The next coefficient is ~(3/4)(1/4)=3/16~.");
ask("Find the conditional mean","The conditional PGF of an odd wait is ~H(t)=3t/(4-t^2)~. Find its mean.",
  d,start(5,0),"5/3","Differentiate the quotient.",
  "The derivative is ~(12+3t^2)/(4-t^2)^2~.",
  "At one this gives ~15/9=5/3~.");

section("Put a limit on each independent run",undefined,12,[21,22,24,26],
  "A scanner attempts a read until success or after three attempts. Each independent attempt succeeds with probability one half. For the number R of attempts, the probabilities are ~1/2,1/4,1/4~ at counts 1, 2, 3. Construct this single-run PGF before multiplying independent copies.",
  ["Two scans with separate limits","The single-run PGF is ~F(t)=(2t+t^2+t^3)/4~. Two independent runs have sum PGF ~F(t)^2~. A total of four attempts comes from (1,3), (2,2) and (3,1). The probability is ~1/8+1/16+1/8=5/16~."]);
ask("Model one capped scan","A scanner stops after success or three attempts. Each independent attempt succeeds with probability one half. Find the coefficient of ~t^3~ in the PGF of attempts used.",
  e,start(3,0),"1/4","The third attempt is made regardless of its eventual result.",
  "Two failures are required first.",
  "Their probability is ~1/4~.");
ask("Differentiate one run","The PGF of a scanner run is ~F(t)=(2t+t^2+t^3)/4~. Find ~F'(1)~.",
  e,start(3,0),"7/4","Differentiate all three powers.",
  "The derivative is ~(2+2t+3t^2)/4~.",
  "At one this is ~7/4~.");
ask("Check one variance","A run length has PGF ~F(t)=(2t+t^2+t^3)/4~. Find its variance.",
  e,start(3,0),"11/16","Compute the second factorial moment.",
  "The derivatives at one are ~F'(1)=7/4~ and ~F''(1)=(2+6)/4=2~.",
  "The variance is ~2+7/4-49/16=11/16~.");
ask("Combine the two limits","Two independent scans each have PGF ~(2t+t^2+t^3)/4~. Find the probability that they use four attempts altogether.",
  e,start(4,1),"5/16","Pair the two attempt counts.",
  "The three routes have probabilities ~1/8,1/16,1/8~.",
  "Their sum is ~5/16~.");
ask("Check the upper endpoint","Two independent scanner runs each have attempt PGF ~(2t+t^2+t^3)/4~. Find the probability of reaching the largest combined total.",
  e,start(6,1),"1/16","Each scan must take three attempts.",
  "The maximum is six and each run reaches three with probability ~1/4~.",
  "Independence gives ~1/16~.");
ask("Plan a time allowance","Two independent runs have common PGF ~(2t+t^2+t^3)/4~. Each attempt takes one minute with no other delay. Find the probability that both runs together take at most four minutes.",
  e,start(4,1),"13/16","Subtract the outcomes above four.",
  "Five minutes occurs for (2,3) or (3,2), with total probability ~2/16~. Six has probability ~1/16~.",
  "The probability of meeting the deadline is ~1-3/16=13/16~.");
ask("Use independence for spread","A capped run has variance ~11/16~. Find the variance of the total of two independent runs with this law.",
  e,start(3,1),"11/8","Distinguish the sum from twice one run.",
  "The covariance is zero.",
  "Add the two variances to get ~22/16=11/8~.");

section("Decide whether a model meets a target",undefined,7,[28,29,30],
  "Define a deadline as an inequality in the total number of attempts. Use the cumulative probabilities for the actual stopping rules. A mean is useful for planning many runs, but an individual deadline requires a tail calculation.",
  ["A service promise","Two independent capped scans have total PGF ~(4t^2+4t^3+5t^4+2t^5+t^6)/16~. Completion by four attempts has probability ~13/16~, below 90%. By five it has probability ~15/16~, so five is the smallest allowance reaching 90%."]);
ask("Exit · check a proposed allowance","For a pair of capped scans with total PGF ~(4t^2+4t^3+5t^4+2t^5+t^6)/16~, calculate the probability of completing within three attempts.",
  e,start(3,1),"1/2","Include the minimum total as well as three.",
  "The first two coefficients are ~4/16~ and ~4/16~.",
  "They add to ~8/16=1/2~.");
ask("Exit · determine the minimum deadline","The PGF of the total attempts is ~(4t^2+4t^3+5t^4+2t^5+t^6)/16~. Find the least whole number of attempts giving at least 90% chance of completion.",
  e,start(5,1),5,"Compare neighbouring cumulative probabilities.",
  "By four attempts the probability is ~13/16=0.8125~. By five it is ~15/16=0.9375~.",
  "The threshold is first reached at five.");
ask("Exit · condition on meeting the deadline","For total PGF ~(4t^2+4t^3+5t^4+2t^5+t^6)/16~, find the probability that exactly four attempts were used given that at most five were used.",
  e,start(5,1),"1/3","The numerator event is inside the conditioning event.",
  "Exactly four has probability ~5/16~. At most five has probability ~15/16~.",
  "Divide to obtain ~5/15=1/3~.");

export const fsPgfModellingDeck=assemble(advancedLessons.find(l=>l.id==="fsPgfModelling")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"How can two rules with the same four-attempt deadline produce different probabilities at the final attempt?",
  objective:"Construct PGFs for unfamiliar processes by separating restarts, forced stops, conditional events and independent repetitions.",
  success:"I can justify a model from its stopping rule, recover probabilities and moments, and assess a deadline using the relevant tail.",
  codes:"9231 Further Probability & Statistics · 4.5 Probability generating functions · Modelling",
  homework:"A lock tries an independent signal of success probability one quarter, then one of probability two thirds, alternating until success. Derive its PGF by restarting after a failed pair. Use a derivative to find the mean wait. Find the probability that success occurs by the fourth signal.",
  examples,notes:[
    ["Restart","Attach both the probability of repeating and the power counting spent attempts."],
    ["Limit","A forced stop keeps the probability of every path reaching the last attempt."],
    ["Selection","Weight the possible source PGFs by their selection probabilities."],
    ["Conditioning","Divide the retained terms by their combined probability."],
    ["Deadline","Test the first cumulative probability at or above the stated threshold."]
  ]
});
