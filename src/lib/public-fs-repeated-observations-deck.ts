import {advancedLessons} from "./public-advanced-lessons";
import type {FSPgfCopiesModel} from "./public-fs-repeated-observations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSPgfCopiesModel>();
const a="fsPgfFirstTotals",b="fsPgfRoutes",c="fsPgfRepeatWait",d="fsPgfRepeatSpread",e="fsPgfFirstTwo";
const start=(...v:number[])=>[...v,0];

section("Find the first attainable totals",undefined,10,[1,2,4],
  "For independent observations with the same PGF G, the sum ~S_n=X_1+\\cdots+X_n~ has PGF ~[G(t)]^n~. If the smallest outcome is m, the first possible total is ~nm~. To locate the next power, inspect the smallest positive increase from m in a single observation.",
  ["Four sealed packs","Each pack independently contains one, three or four cards with probabilities ~1/2,1/4,1/4~. The total has PGF ~((2t+t^3+t^4)/4)^4~. Four cards occur with probability ~1/16~. Five is impossible. Six needs one three-card pack and three single cards, with probability ~4(1/4)(1/2)^3=1/8~."]);
ask("Find the lower endpoint","Four independent packs each have PGF ~(2t+t^3+t^4)/4~. What is the smallest possible total number of cards?",
  a,start(4,0),4,"List the smallest count from each pack.",
  "Every pack contains at least one card.",
  "All four can contain one card, giving a minimum of four.");
ask("Read the first coefficient","A sum has PGF ~((2t+t^3+t^4)/4)^4~. Calculate the probability of exactly four.",
  a,start(4,0),"1/16","Every bracket must contribute its first term.",
  "The linear coefficient in one factor is ~2/4~.",
  "The product of four such coefficients is ~(1/2)^4=1/16~.");
ask("Identify the missing power","Four packs independently contain one, three or four cards. All three sizes are possible. Find the probability of five cards in total.",
  a,start(4,1),0,"Measure the increase above the minimum.",
  "Five needs one extra card above four.",
  "The smallest positive increase is two, so the probability is zero.");
ask("Choose the exceptional pack","For a total with PGF ~((2t+t^3+t^4)/4)^4~, calculate ~P(S_4=6)~.",
  a,start(4,1),"1/8","Increase just one pack from one to three.",
  "There are four choices for that pack. Each arrangement has probability ~(1/4)(1/2)^3~.",
  "The total is ~4/32=1/8~.");
ask("Change the number of packs","Six packs independently contain one, three or four cards with probabilities ~1/2,1/4,1/4~. Find the probability of eight cards.",
  a,start(6,1),"3/64","The increase from the minimum is two.",
  "One pack must contain three cards and five must each contain one.",
  "The probability is ~6(1/4)(1/2)^5=3/64~.");

section("Combine several routes to a coefficient",undefined,10,[6,7,9,10],
  "For four independent scores of zero, one or two, a total r can arise in several ways. If h draws give two and k give one, require ~2h+k=r~ and ~h+k\\le4~. Choose positions for twos first and then for ones. All remaining positions give zero.",
  ["A token game","A draw has PGF ~(2+t+t^2)/4~. To reach two in four draws use a single two or two ones. The first route has weight ~4(2^3)=32~ and the second has weight ~\\binom42 2^2=24~. The probability is ~(32+24)/4^4=7/32~."]);
ask("Count arrangements of two ones","Four draws yield two ones and two zeros. How many ordered sequences have this composition?",
  b,start(2,0),6,"Choose the locations for the ones.",
  "There are four choices for a first marked location and three for another.",
  "Each pair was counted twice, so there are ~4(3)/2=6~ arrangements.");
ask("Collect two competing routes","Each of four independent draws has PGF ~(2+t+t^2)/4~. Find the probability of two points in total.",
  b,start(2,0),"7/32","Count the cases with and without a two.",
  "One two gives ~4(2^3)=32~ units of weight. Two ones give ~6(2^2)=24~.",
  "The total probability is ~56/256=7/32~.");
ask("Place a two and a one","Four independent scores have PGF ~(2+t+t^2)/4~ each. Find the probability that the four scores are 2, 1, 0 and 0 in any order.",
  b,start(3,0),"3/16","Choose distinct locations for the two and the one.",
  "The twelve orders have probability ~(1/4)^2(1/2)^2=1/64~ each.",
  "This gives ~12/64=3/16~.");
ask("Collect all ways to score four","Calculate the coefficient of ~t^4~ in ~((2+t+t^2)/4)^4~.",
  b,start(4,0),"49/256","Separate the cases with zero, one or two twos.",
  "Four ones have weight 1. One two, two ones and a zero have weight ~12(2)=24~. Two twos and two zeros have weight ~6(4)=24~.",
  "The sum is ~49/256~.");
ask("Find a short cumulative probability","Four independent draws have common PGF ~(2+t+t^2)/4~. Find the probability of scoring at most two points in total.",
  b,start(2,1),"13/32","Find the coefficients at zero, one and two.",
  "Their weights over 256 are ~2^4=16~, ~4(2^3)=32~ and ~32+24=56~.",
  "The sum is ~104/256=13/32~.");

section("Fix the final success",undefined,11,[11,12,14,15],
  "Independent trials have success probability p. The total time T through success number n is the sum of n independent geometric waits, with PGF ~[pt/(1-(1-p)t)]^n~. For ~k\\ge n~, the final trial must succeed. Among the preceding ~k-1~ trials place exactly ~n-1~ successes. This gives ~P(T=k)=\\binom{k-1}{n-1}p^n(1-p)^{k-n}~.",
  ["A third hit on attempt five","With independent fair attempts, the last of five must hit. The first four need two hits and two misses. There are ~\\binom42=6~ orders, each having probability ~1/32~ including the final hit. Thus ~P(T=5)=3/16~."]);
ask("Choose the final position","In a sequence ending at the third success on trial five, how many positions are available for the first two successes?",
  c,start(2,0),4,"Reserve trial five.",
  "It must give the final success.",
  "Only trials one through four remain available.");
ask("Count the admissible orders","A trial sequence stops at its third success. How many success and failure sequences end for the first time on trial five?",
  c,start(2,0),6,"Fix the fifth outcome as a success.",
  "Choose two successful positions out of the first four.",
  "The count is ~\\binom42=6~.");
ask("Finish as early as possible","Independent attempts each succeed with probability one half. Find the probability that the third success occurs on trial three.",
  c,start(0,0),"1/8","No failures fit before the third success.",
  "All three trials must succeed.",
  "This has probability ~(1/2)^3=1/8~.");
ask("Wait for one more success","Independent trials each succeed with probability one half. Calculate the probability that the fourth success occurs on trial six.",
  c,start(2,1),"5/32","Fix the sixth result and arrange the first five.",
  "Choose three successes in the first five trials in ~\\binom53=10~ ways.",
  "Each complete sequence has probability ~1/64~, giving ~10/64=5/32~.");
ask("Interpret a wrong count","For the third success to occur on trial four, a learner uses ~\\binom43~ orders. How many of these orders finish the third success too early?",
  c,start(1,0),1,"Consider the unique failure among the four outcomes.",
  "The orders with a success last are valid.",
  "Only the arrangement with the failure last reaches three successes before trial four. Exactly one order is invalid.");

section("Use the moments of repeated observations",undefined,10,[16,17,19],
  "When ~S_n~ is the sum of n independent observations with common mean m and variance v, its mean is ~nm~ and variance is ~nv~. The second result uses independence. Multiplying a single observation by n gives variance ~n^2v~ instead.",
  ["Five fresh readings","A binary reading equals one with probability 0.4, giving mean 0.4 and variance ~0.4(0.6)=0.24~. Five independent readings give mean two and variance 1.2. Recording the same reading five times gives mean two and variance six."]);
ask("Predict the mean count","Five independent readings each equal one with probability 0.4 and zero otherwise. Find the mean total.",
  d,start(5,0),2,"Find the expected value of a single reading.",
  "It is ~0(0.6)+1(0.4)=0.4~.",
  "Add five means to obtain ~5(0.4)=2~.");
ask("Predict the variance","Five independent binary readings have success probability 0.4 each. Find the variance of their sum.",
  d,start(5,0),1.2,"Each reading has variance ~p(1-p)~.",
  "The single variance is ~0.4(0.6)=0.24~.",
  "Add the five variances to obtain ~1.2~.");
ask("Reuse a single reading","One binary observation X with success probability 0.4 is multiplied by five. Find the variance of ~5X~.",
  d,start(5,1),6,"All five records are the same random value.",
  "The variance of X is ~0.4(0.6)=0.24~.",
  "Scaling multiplies the variance by 25, giving six.");
ask("Infer the sample size","A sum of n independent binary readings with success probability 0.4 has variance 1.44. Find n.",
  d,start(6,0),6,"Divide by a single variance.",
  "Each variance is ~0.4(0.6)=0.24~.",
  "Since ~0.24n=1.44~, there are six readings.");
ask("Check a zero count","Independent binary readings, each with success probability 0.4, give a sum with mean two. What is the probability that the sum is zero?",
  d,start(5,0),0.07776,"Use the mean to identify how many trials took place.",
  "The mean is ~0.4n=2~, so there are five trials.",
  "Every trial must fail, giving ~0.6^5=0.07776~.");

section("Work backwards from the first two coefficients",undefined,12,[21,22,24,26],
  "Suppose a single observation has PGF ~a+bt+ct^2~ with ~a>0~. For n independent observations, ~P(S_n=0)=a^n~ and ~P(S_n=1)=na^{n-1}b~. Recover the positive root a, solve for b and check that ~c=1-a-b~ is non-negative.",
  ["Restore a lost probability table","Three independent draws give ~P(S=0)=0.064~ and ~P(S=1)=0.144~. The zero probability of one draw is ~a=\\sqrt[3]{0.064}=0.4~. Next ~3(0.4)^2b=0.144~, giving ~b=0.3~. The remaining mass is ~c=0.3~."]);
ask("Take the correct root","The sum of three independent copies of a non-negative integer variable equals zero with probability 0.064. Find the probability that one copy equals zero.",
  e,start(4,0),0.4,"Every copy must be zero.",
  "Write ~a^3=0.064~.",
  "The non-negative root is ~a=0.4~.");
ask("Recover the linear term","For ~G_S(t)=(0.4+bt+ct^2)^3~, the probability of a total of one is 0.144. Find b.",
  e,start(4,0),0.3,"Exactly one factor contributes its linear term.",
  "There are three choices and two remaining constants, giving ~3(0.4)^2b=0.144~.",
  "Thus ~b=0.144/0.48=0.3~.");
ask("Complete the individual distribution","The sum of three independent copies has PGF ~(0.4+0.3t+ct^2)^3~. Each bracket is a PGF. Find c.",
  e,start(4,0),0.3,"Normalise a single factor.",
  "At one each bracket must give one.",
  "This requires ~c=1-0.4-0.3=0.3~.");
ask("Test the next coefficient","Each of three independent draws has PGF ~0.4+0.3t+0.3t^2~. Find ~P(S=2)~ for their sum.",
  e,start(4,0),0.252,"One two or two ones can give this total.",
  "The contributions are ~3(0.3)(0.4)^2=0.144~ and ~3(0.3)^2(0.4)=0.108~.",
  "Together they give 0.252.");
ask("Alter the balance","Each of three independent draws takes 0, 1 and 2 with probabilities 0.4, 0.45 and 0.15. Calculate the probability of a total of one.",
  e,start(4,1),0.216,"Select which draw scores one.",
  "It has probability 0.45, and the other two must be zero.",
  "This gives ~3(0.45)(0.4)^2=0.216~.");
ask("Reject an inconsistent record","Three independent copies with PGF ~0.4+bt+ct^2~ each are reported to give ~P(S=1)=0.36~. What value of c would be forced?",
  e,start(4,0),-0.15,"Solve for b before testing validity.",
  "The linear coefficient demands ~0.48b=0.36~, so ~b=0.75~.",
  "This gives ~c=1-0.4-0.75=-0.15~. The record cannot be correct.");
ask("Solve a different inverse problem","Three independent draws from 0, 1 and 2 have common probabilities a, b and c. Their sum has probabilities 0.216 at both zero and one. Find a, b and c in order.",
  e,start(6,0),[0.6,0.2,0.2],"Use the two lowest powers of the cube.",
  "First ~a^3=0.216~, so ~a=0.6~. Then ~3(0.6)^2b=0.216~, giving ~b=0.2~.",
  "The remaining probability is ~1-0.6-0.2=0.2~.","ordered");

section("Validate an inverse model",undefined,7,[28,29,30],
  "Use an extra condition that was not needed to reconstruct the law. Check the next coefficient, mean or largest outcome. If the check fails, reconsider the claimed distribution and the assumption of independent repetitions.",
  ["A check at the highest power","If the individual PGF is ~0.6+0.3t+0.1t^2~, three independent observations give a total of six only if all three equal two. The top coefficient is ~0.1^3=0.001~. The mean total is ~3(0.3+2(0.1))=1.5~."]);
ask("Exit · use two total probabilities","Three independent copies on 0, 1 and 2 have probabilities a, b and c. The total has probabilities 0.216 at zero and 0.324 at one. Find b.",
  e,start(6,1),0.3,"Use the cube root of the first probability.",
  "The root is 0.6, giving ~3(0.6)^2b=0.324~.",
  "Solving gives ~b=0.3~.");
ask("Exit · verify the far endpoint","For three independent draws with common PGF ~0.6+0.3t+0.1t^2~, find the probability of a total of six.",
  e,start(6,1),0.001,"Only three maximum scores will work.",
  "Each maximum has probability 0.1.",
  "The joint probability is ~0.1^3=0.001~.");
ask("Exit · use a separate moment check","The PGF of a total is ~(0.6+0.3t+0.1t^2)^3~. Find the expected total.",
  e,start(6,1),1.5,"Differentiate the outer cube and inner polynomial.",
  "At one the bracket is one and its derivative is ~0.3+0.2=0.5~.",
  "The derivative of the whole function at one is ~3(1)^2(0.5)=1.5~.");

export const fsPgfCopiesDeck=assemble(advancedLessons.find(l=>l.id==="fsPgfCopies")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"Could the first two probabilities of a total recover all three probabilities of a single draw?",
  objective:"Construct the PGF for repeated independent observations, find selected coefficients and reconstruct an individual distribution.",
  success:"I can locate support gaps, count disjoint routes to a total and test a recovered law against a further condition.",
  codes:"9231 Further Probability & Statistics · 4.5 Probability generating functions · Repetition and inverse problems",
  homework:"Four independent copies on 0, 1 and 2 have sum probabilities 0.0625 at zero and 0.15 at one. Recover the individual probabilities. Find the probability of a total of two by separating its two routes. Check whether an expected total of three would be consistent.",
  examples,notes:[
    ["Repeated sum","Use a power of the whole generating function for independent copies."],
    ["Minimum","Add the smallest possible counts before looking for the next increase."],
    ["Routes","Decide the required composition and count distinct placements."],
    ["Waiting time","Keep the final success in its fixed position."],
    ["Inverse check","Recover the constant first and verify a separate coefficient or moment."]
  ]
});
