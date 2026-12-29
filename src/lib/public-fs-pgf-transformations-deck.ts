import {advancedLessons} from "./public-advanced-lessons";
import type {FSPgfTransformModel} from "./public-fs-pgf-transformations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSPgfTransformModel>();
const a="fsPgfMap",b="fsPgfReflect",c="fsPgfCopy",d="fsPgfCombination",e="fsPgfDifference";
const start=(...v:number[])=>[...v,0];

section("Change the outcome, keep its probability",undefined,10,[1,2,4],
  "For integers a and b, the score ~S=aX+b~ satisfies ~t^S=t^b(t^a)^X~. Taking expectations gives ~G_S(t)=t^bG_X(t^a)~ wherever the expressions are defined. A shift adds b to each exponent and a scale multiplies the original exponent by a. When ~a=0~, all the probability moves to b.",
  ["A badge score","Let ~G_X(t)=(1+3t+4t^2)/8~. If a badge scores two points plus twice the count, ~G_S(t)=t^2G_X(t^2)=(t^2+3t^4+4t^6)/8~. The scores are 2, 4 and 6 with the original probabilities. There is no score of five."]);
ask("Translate an outcome","X takes 0, 1, 2 with probabilities ~1/8,3/8,4/8~. For ~S=X+2~, find ~P(S=3)~.",
  a,start(2,0),"3/8","Undo the fixed bonus.",
  "Solving ~X+2=3~ gives ~X=1~.",
  "The probability remains ~3/8~.");
ask("Place the bonus correctly","Which operation produces the PGF for ~S=2X+2~?",
  a,start(2,1),"Replace t by its square and multiply the result by the square of t","Write the power corresponding to X.",
  "The identity ~t^{2X+2}=t^2(t^2)^X~ separates the two changes.",
  "Expectation gives ~t^2G_X(t^2)~.",["Square the PGF and add two","Replace t by twice t","Replace t by its square and multiply the result by the square of t","Multiply the PGF by four"]);
ask("Read the new endpoints","A count can be 0, 1 or 2, all with positive probability. Find the minimum and maximum of ~2X+2~ in order.",
  a,start(2,1),[2,6],"Check the smallest and largest counts.",
  "The rule is increasing. Count zero gives two.",
  "Count two gives ~2(2)+2=6~.","ordered");
ask("Check a proposed score","A score has PGF ~t^2(1+3t^2+4t^4)/8~. Find ~P(S=5)~.",
  a,start(2,1),0,"List the powers after multiplying by the square.",
  "The powers are 2, 4 and 6.",
  "Five is missing, so the probability is zero.");
ask("Collapse all outcomes","A machine changes its scoring rule to ~S=0X+4~ for every count. Find the coefficient of ~t^4~ in its score PGF.",
  a,start(4,0),1,"Different original outcomes can now give one score.",
  "Every original probability moves to four.",
  "The new PGF is ~t^4~ and the coefficient is one.");

section("Read negative scores carefully",undefined,10,[6,7,9,10],
  "If a finite integer score can be negative, the generating expression can contain negative powers of t. Such a sum is a Laurent polynomial. For non-zero t, ~G_{b-X}(t)=t^bG_X(t^{-1})~. The coefficient of ~t^{-1}~ gives the probability of a score of minus one. A fixed upward shift can remove all negative exponents.",
  ["Deduct one per fault","Suppose ~G_X(t)=(1+3t+4t^2)/8~. Starting with one point gives ~S=1-X~ and ~G_S(t)=(t+3+4t^{-1})/8~. Its lowest power is minus one. The probability of a negative score is ~4/8=1/2~. Multiplying by t gives the ordinary PGF for ~S+1~."]);
ask("Interpret a negative exponent","A score has generating expression ~(t+3+4t^{-1})/8~. Find the probability of a score of minus one.",
  b,start(1,0),"1/2","Read the coefficient of the negative power.",
  "The exponent is the score and the coefficient is a probability.",
  "The coefficient of ~t^{-1}~ is ~4/8=1/2~.");
ask("Avoid an undefined substitution","Which method recovers the probability of zero for ~G(t)=(t+3+4t^{-1})/8~?",
  b,start(1,0),"Read the constant coefficient","The generating expression has a negative power.",
  "At zero the term ~t^{-1}~ is undefined.",
  "The constant coefficient remains meaningful and gives the answer ~3/8~.",["Read the constant coefficient","Substitute zero directly","Add the coefficients of the positive powers","Evaluate at one"]);
ask("Find the smallest exponent","A fault count X can be 0, 1 or 2. A score starts at one and loses two per fault. Find the lowest exponent in its generating expression.",
  b,start(1,1),-3,"A larger count gives a smaller score.",
  "The maximum fault count is two.",
  "The minimum score is ~1-2(2)=-3~.");
ask("Collect all negative outcomes","For ~G_X(t)=(1+3t+4t^2)/8~ and ~S=1-2X~, find ~P(S<0)~.",
  b,start(1,1),"7/8","Solve the inequality in X.",
  "The score is negative for ~X>1/2~, so counts one and two qualify.",
  "The probabilities add to ~3/8+4/8=7/8~.");
ask("Return to non-negative powers","The possible scores for ~S=1-2X~ are 1, −1 and −3. Find the smallest integer h such that ~S+h~ has only non-negative outcomes.",
  b,start(4,1),3,"Raise the smallest possible score to zero.",
  "We need ~-3+h\\ge0~.",
  "The least shift is three. The new scores are 4, 2 and 0.");

section("Compare one doubled count with two draws",undefined,11,[11,12,14,15],
  "Doubling the value of X gives ~G_{2X}(t)=G_X(t^2)~. Adding independent draws with the same law gives ~G_{X_1+X_2}(t)=G_X(t)^2~. These operations agree on the expected total but can give different supports and variances.",
  ["Double points or a second attempt","With ~G_X(t)=(1+3t+4t^2)/8~, doubling gives two points when ~X=1~, with probability ~3/8~. On two independent attempts a total of two can arise as (0,2), (1,1) or (2,0). Their probability is ~(4+9+4)/64=17/64~."]);
ask("Double one outcome","A count has PGF ~(1+3t+4t^2)/8~. What is the probability that twice this count equals two?",
  c,start(2,0),"3/8","The score is obtained from a single count.",
  "A score of two requires ~X=1~.",
  "Read the original linear coefficient ~3/8~.");
ask("Add two fresh attempts","Two independent counts have common PGF ~(1+3t+4t^2)/8~. Find the probability of a total of two.",
  c,start(2,1),"17/64","List ordered pairs of counts.",
  "The weights for (0,2), (1,1) and (2,0) are 4, 9 and 4 over 64.",
  "The sum is ~17/64~.");
ask("Look for an odd total","Two independent attempts each have PGF ~(1+3t+4t^2)/8~. Find the probability of scoring one point in total.",
  c,start(1,1),"3/32","Exactly one attempt must score one and the other zero.",
  "The two orders give ~2(1/8)(3/8)~.",
  "This equals ~6/64=3/32~. A doubled single count could never give one.");
ask("Scale a variance","A count X has variance ~31/64~. Calculate the variance of ~2X~.",
  c,start(2,0),"31/16","Doubling values doubles their deviations.",
  "Squared deviations acquire a factor of four.",
  "The variance is ~4(31/64)=31/16~.");
ask("Add independent variances","Independent counts ~X_1,X_2~ have variance ~31/64~ each. Find the variance of their sum.",
  c,start(2,1),"31/32","The covariance is zero.",
  "Add the two variances to get ~62/64~.",
  "This is ~31/32~, half the variance from doubling one observation.");

section("Build a linear combination",undefined,10,[16,17,19],
  "For independent integer counts, ~G_{c+aX+bY}(t)=t^cG_X(t^a)G_Y(t^b)~ wherever defined. Keep each count in its own factor. For a desired score first identify the pairs satisfying the scoring equation, then multiply and add their probabilities.",
  ["A bonus and two channels","X takes 0, 1, 2 with weights 1, 3, 4 out of eight. Independent Y takes 0, 1, 2 with weights 2, 1, 1 out of four. For ~S=1+2X+Y~, the pairs giving three are (0,2) and (1,0). Their probability is ~(1+6)/32=7/32~."]);
ask("Count the routes","X and Y independently take 0, 1 and 2 with all probabilities positive. How many pairs give ~1+2X+Y=3~?",
  d,start(3,0),2,"Remove the bonus first.",
  "The equation becomes ~2X+Y=2~.",
  "The pairs (0,2) and (1,0) are the only two possibilities.");
ask("Apply the weights","Independent X and Y take 0, 1, 2 with respective weights ~1,3,4~ out of eight and ~2,1,1~ out of four. Find ~P(1+2X+Y=3)~.",
  d,start(3,0),"7/32","Identify Y once X is fixed.",
  "The qualifying pairs (0,2) and (1,0) contribute ~1/32~ and ~6/32~.",
  "Their sum is ~7/32~.");
ask("Find the unique top score","For independent X and Y with PGFs ~(1+3t+4t^2)/8~ and ~(2+t+t^2)/4~, find ~P(1+2X+Y=7)~.",
  d,start(7,0),"1/8","The target is the largest possible score.",
  "Both counts have to equal two.",
  "The probability is ~(4/8)(1/4)=1/8~.");
ask("Reverse the second contribution","Independent X and Y have PGFs ~(1+3t+4t^2)/8~ and ~(2+t+t^2)/4~. Find ~P(1+2X-Y=3)~.",
  d,start(3,1),"5/16","Solve ~2X-Y=2~ instead of adding the second count.",
  "The pairs (1,0) and (2,2) have probabilities ~6/32~ and ~4/32~.",
  "Together these give ~10/32=5/16~.");
ask("Find a signed mean","For counts with means ~11/8~ and ~3/4~ respectively, find the mean of ~1+2X-Y~.",
  d,start(1,1),3,"Apply the coefficients to the expected counts.",
  "The mean is ~1+2(11/8)-3/4~.",
  "Combining terms gives ~1+11/4-3/4=3~. Independence is unnecessary for this mean.");

section("Interpret a difference",undefined,12,[21,22,24,26],
  "For independent X and Y, ~G_D(t)=G_X(t)G_Y(t^{-1})~ generates ~D=X-Y~. A tie is the constant term. To read the probability of a negative difference, use the corresponding negative exponent or shift the whole distribution and adjust the target power.",
  ["A tie between counters","Let independent X and Y have PGFs ~(1+3t+4t^2)/8~ and ~(2+t+t^2)/4~. In the product with the second argument inverted, the constant uses equal exponents from the original functions. The tie probability is ~(2+3+4)/32=9/32~."]);
ask("Calculate the tie probability","Independent X and Y have weights ~1,3,4~ out of eight and ~2,1,1~ out of four at counts 0, 1, 2. Find ~P(X=Y)~.",
  e,start(3,0),"9/32","Use the three equal pairs.",
  "The pairs (0,0), (1,1) and (2,2) contribute weights ~2,3,4~ out of 32.",
  "The total is ~9/32~.");
ask("Trail by one","Independent counts have PGFs ~G_X(t)=(1+3t+4t^2)/8~ and ~G_Y(t)=(2+t+t^2)/4~. Find ~P(X-Y=-1)~.",
  e,start(2,0),"1/8","Y exceeds X by one.",
  "The pairs (0,1) and (1,2) have weights one and three out of 32.",
  "Thus the probability is ~4/32=1/8~.");
ask("Read the smallest difference","For independent X and Y with PGFs ~(1+3t+4t^2)/8~ and ~(2+t+t^2)/4~, find the coefficient at power −2 in the generating expression for ~X-Y~.",
  e,start(1,0),"1/32","Only the greatest possible lead for Y works.",
  "We need ~X=0~ and ~Y=2~.",
  "The probability is ~(1/8)(1/4)=1/32~.");
ask("Lead by one","Let independent X and Y take 0, 1, 2 with probabilities proportional to 1, 3, 4 and 2, 1, 1 respectively. Find ~P(X-Y=1)~.",
  e,start(4,0),"5/16","List pairs in X, Y order.",
  "The pairs are (1,0) and (2,1) with weights six and four out of 32.",
  "The probability is ~10/32=5/16~.");
ask("Use the positive powers","For independent X and Y with PGFs ~(1+3t+4t^2)/8~ and ~(2+t+t^2)/4~, find ~P(X>Y)~.",
  e,start(5,0),"9/16","The difference must be one or two.",
  "For a lead of one, the weight is ~3(2)+4(1)=10~. A lead of two adds ~4(2)=8~.",
  "The combined probability is ~18/32=9/16~.");
ask("Move a tie to a new power","Define ~S=2+X-Y~. Which exponent in its PGF represents a tie between X and Y?",
  e,start(5,1),2,"Substitute equal values into the score.",
  "A tie makes the difference zero.",
  "The shifted score is then two, so read the quadratic coefficient.");
ask("Recover a shifted constant","Independent X and Y have PGFs ~(1+3t+4t^2)/8~ and ~(2+t+t^2)/4~. Find the constant term of the PGF of ~2+X-Y~.",
  e,start(3,1),"1/32","A zero score requires a difference of minus two.",
  "This occurs only at ~X=0,Y=2~.",
  "Their joint probability is ~1/32~.");

section("Check the shifted polynomial",undefined,7,[28,29,30],
  "If X and Y are both supported on 0, 1 and 2, the difference lies between −2 and 2. Adding two turns the generating expression into a polynomial on powers 0 through 4. Verify the coefficients total one and return every final statement to the original event.",
  ["Shift and check the lead","With independent counts of weights ~1,3,4~ and ~2,1,1~, the PGF for ~2+X-Y~ is ~(1+4t+9t^2+10t^3+8t^4)/32~. Its coefficients total one. A strict lead means a shifted score above two, giving ~(10+8)/32=9/16~."]);
ask("Exit · translate an event","For ~S=2+X-Y~, which score S means that X is one behind Y?",
  e,start(4,1),1,"Write the event as a difference.",
  "One behind means ~X-Y=-1~.",
  "The shifted score is ~2-1=1~.");
ask("Exit · use both lower powers","The PGF of ~S=2+X-Y~ is ~(1+4t+9t^2+10t^3+8t^4)/32~. Find ~P(X<Y)~.",
  e,start(4,1),"5/32","The original difference must be negative.",
  "The shifted scores below two are zero and one.",
  "The coefficients add to ~(1+4)/32=5/32~.");
ask("Exit · include a tie","For ~S=2+X-Y~ with PGF ~(1+4t+9t^2+10t^3+8t^4)/32~, find ~P(X\\ge Y)~.",
  e,start(5,1),"27/32","Translate the inequality including equality.",
  "The event is ~S\\ge2~.",
  "Adding the final three coefficients gives ~(9+10+8)/32=27/32~.");

export const fsPgfTransformDeck=assemble(advancedLessons.find(l=>l.id==="fsPgfTransform")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Why does doubling one score leave gaps that a second independent attempt can fill?",
  objective:"Construct generating expressions for integer linear combinations and recover events from both positive and negative powers.",
  success:"I can distinguish two kinds of repetition, change the direction of a score and shift a signed distribution without losing any outcomes.",
  codes:"9231 Further Probability & Statistics · 4.5 Probability generating functions · Integer transformations",
  homework:"Independent X and Y have PGFs ~(1+2t)/3~ and ~(1+t+t^2)/3~. Form the generating expression of ~D=2X-Y~. Turn it into an ordinary polynomial for ~D+2~. Use that polynomial to find the probability of a strictly negative D.",
  examples,notes:[
    ["Shift","Add the same number to each exponent by multiplying by a power of t."],
    ["Scale","Substitute a power of t into the original function."],
    ["Copies","Add independent observations by multiplying their generating functions."],
    ["Negative scores","A negative exponent still carries a non-negative probability."],
    ["Event check","When shifting powers, move the target by the same amount."]
  ]
});
