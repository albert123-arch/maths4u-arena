import {advancedLessons} from "./public-advanced-lessons";
import type {FSPgfExtractModel} from "./public-fs-probabilities-from-pgfs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSPgfExtractModel>();
const a="fsPgfShiftPick",b="fsPgfSquaredPick",c="fsPgfExpPick",d="fsPgfSplitPick",e="fsPgfOddPick";
const start=(...v:number[])=>[...v,0];

section("Read a coefficient after a shift",undefined,10,[1,2,4],
  "The symbol ~[t^r]G(t)~ means the coefficient multiplying ~t^r~ in the expansion around zero. It equals ~P(X=r)~. A factor ~t^m~ supplies m powers before the expansion begins. To get a cumulative probability, add all relevant coefficients.",
  ["A crate with two fixed items","A crate contains two items and can receive five more, each independently included with probability ~1/3~. For the total, ~G(t)=t^2(2+t)^5/243~. Four items require two additions. Thus ~P(X=4)=\\binom52 2^3/243=80/243~."]);
ask("Subtract the initial power","For ~G(t)=t^2(2+t)^5/243~, which power must be selected from the five brackets to obtain the fourth power overall? Give the exponent.",
  a,start(4,0),2,"The factor outside already supplies two powers.",
  "Write the target as ~2+r=4~.",
  "The brackets must supply ~r=2~.");
ask("Find the first positive term","For ~G(t)=t^2(2+t)^5/243~, find ~P(X=2)~.",
  a,start(2,0),"32/243","Choose the constant from each bracket.",
  "The initial factor supplies both powers.",
  "The constant in ~(2+t)^5~ is ~2^5=32~, so the probability is ~32/243~.");
ask("Allow three optional items","A crate has total count PGF ~t^2(2+t)^5/243~. Find the exact probability of five items.",
  a,start(5,0),"40/243","Obtain three more powers from five factors.",
  "The three linear choices can be made in ten ways. The other two factors contribute ~2^2~.",
  "The coefficient is ~10(4)/243=40/243~.");
ask("Stop at the correct degree","A count has PGF ~t^2(2+t)^5/243~. Calculate ~P(X\\le4)~ exactly.",
  a,start(4,1),"64/81","Use at most two powers from the brackets.",
  "The numerator coefficients at 2, 3 and 4 are ~32,5(16),10(8)~.",
  "Their sum is 192. Divide by 243 and reduce to ~64/81~.");
ask("Check the largest exponent","For ~G(t)=t^2(2+t)^5/243~, what is the largest outcome with positive probability?",
  a,start(7,0),7,"Use the highest term in every bracket.",
  "The fifth power inside combines with the outer square.",
  "The resulting seventh power has coefficient ~1/243~, so the maximum is seven.");

section("Expand a repeated denominator",undefined,10,[6,7,9,10],
  "For ~\\lvert u\\rvert<1~, squaring ~1+u+u^2+\\cdots~ gives ~1/(1-u)^2~. The coefficient of ~u^r~ is ~r+1~ because the two exponents can be any non-negative pair summing to r. This gives a direct expansion without repeated differentiation.",
  ["A squared factor","For ~G(t)=4/(3-t)^2~, first write ~G(t)=\\frac49(1-t/3)^{-2}~. The coefficient of ~t^r~ is ~4(r+1)/3^{r+2}~. At ~r=2~ this gives ~12/81=4/27~. The three contributing pairs are (0,2), (1,1) and (2,0)."]);
ask("Find the leading factor","Express ~4/(3-t)^2~ as ~A(1-t/3)^{-2}~. Find A.",
  b,start(2,0),"4/9","Factor three from the entire bracket.",
  "Squaring the factor three contributes nine to the denominator.",
  "Thus ~A=4/9~.");
ask("Count contributing pairs","In the product of two copies of ~1+u+u^2+\\cdots~, how many ordered pairs of powers contribute to ~u^3~?",
  b,start(3,0),4,"Select the exponent from the first factor.",
  "It may be zero, one, two or three.",
  "The other exponent is forced in each case, giving four pairs.");
ask("Keep the repeated factor","Find ~P(X=3)~ when ~G(t)=4/(3-t)^2~.",
  b,start(3,0),"16/243","The cubic multiplier for a squared denominator is four.",
  "The cubic term comes from ~\\frac49\\cdot4(t/3)^3~.",
  "Its coefficient is ~16/243~.");
ask("Sum the first three terms","For ~G(t)=4/(3-t)^2~, find ~P(X\\le2)~.",
  b,start(2,1),"8/9","Include the probability at zero.",
  "The first three terms have coefficients ~4/9,8/27,4/27~.",
  "They add to ~24/27=8/9~.");
ask("Recover an infinite tail","An unbounded count has PGF ~4/(3-t)^2~. Find ~P(X\\ge3)~ exactly.",
  b,start(2,1),"1/9","Avoid adding the infinite series directly.",
  "The excluded probabilities sum to ~4/9+8/27+4/27=8/9~.",
  "Subtracting from one gives ~1/9~.");

section("Multiply a short polynomial by an exponential",undefined,11,[11,12,14,15],
  "Write ~e^{2(t-1)}=e^{-2}\\sum_{r\\ge0}2^rt^r/r!~. A linear multiplier creates two contributions to power r, one from term r and one from term ~r-1~. For the constant term there is no preceding power.",
  ["Two routes to a quadratic term","For ~G(t)=(1+2t)e^{2(t-1)}/3~, use the terms ~1+2t+2t^2+\\cdots~ of ~e^{2t}~. The quadratic coefficient in the product before scaling is ~2+2(2)=6~. Hence ~P(X=2)=2e^{-2}~."]);
ask("Choose a matching term","For ~G(t)=(1+2t)e^{2(t-1)}/3~, which exponent from the exponential combines with the linear term to produce ~t^2~?",
  c,start(2,0),1,"Add exponents when multiplying.",
  "One power comes from ~2t~.",
  "The exponential must supply ~2-1=1~ more power.");
ask("Handle the boundary term","For ~G(t)=(1+2t)e^{2(t-1)}/3~, write ~P(X=0)=ce^{-2}~. Find c.",
  c,start(0,0),"1/3","Only constants can contribute at zero.",
  "The constant of ~e^{2t}~ is one. Only the constant of ~1+2t~ can be used.",
  "After the scale factor ~1/3~, the multiplier is ~c=1/3~.");
ask("Combine linear contributions","For ~G(t)=(1+2t)e^{2(t-1)}/3~, write ~P(X=1)=ce^{-2}~. Find c.",
  c,start(1,0),"4/3","Include the contribution from the linear term outside.",
  "The coefficient of t in ~(1+2t)(1+2t+\\cdots)~ is ~2+2=4~.",
  "After scaling, ~c=4/3~.");
ask("Use a common exponential factor","For ~G(t)=(1+2t)e^{2(t-1)}/3~, find ~P(X\\le2)~ to four decimal places.",
  c,start(2,1),"0.4962","Keep the common factor exact until the end.",
  "The first three coefficients sum to ~e^{-2}(1+4+6)/3~.",
  "This is ~11e^{-2}/3=0.496229\\ldots~, so the answer is 0.4962.","precision");
ask("Retain the factorial","For ~G(t)=(1+2t)e^{2(t-1)}/3~, write ~P(X=3)=ce^{-2}~. Determine c.",
  c,start(3,0),"16/9","The cubic and quadratic exponential terms both matter.",
  "Before dividing by three the multiplier is ~2^3/3!+2(2^2/2!)=4/3+4~.",
  "Divide ~16/3~ by three to obtain ~16/9~.");

section("Split simple factors",undefined,10,[16,17,19],
  "With two distinct linear factors, partial fractions can replace a product of series by a sum. Match numerators before expanding each fraction. A negative term in the decomposition can be acceptable if the combined probabilities are all non-negative.",
  ["Two geometric expansions","For ~G(t)=2/((2-t)(3-t))~, subtract ~2/(3-t)~ from ~2/(2-t)~. The coefficient at r is ~2^{-r}-2/3^{r+1}~ after expanding both series. Thus ~P(X=1)=1/2-2/9=5/18~."]);
ask("Split the product","Write ~2/((2-t)(3-t))=A/(2-t)+B/(3-t)~. Find A and B in order.",
  d,start(1,0),[2,-2],"Clear denominators before substituting.",
  "The identity is ~2=A(3-t)+B(2-t)~.",
  "Substitute two to get ~A=2~ and three to get ~B=-2~.","ordered");
ask("Check a split at zero","Evaluate the constant coefficient of ~2/((2-t)(3-t))~.",
  d,start(0,0),"1/3","Substitution at zero checks the decomposition.",
  "The denominator at zero is six.",
  "The constant is ~2/6=1/3~.");
ask("Use two different ratios","Find the coefficient of ~t^2~ in ~2/((2-t)(3-t))~.",
  d,start(2,0),"19/108","Expand ~2/(2-t)-2/(3-t)~.",
  "The quadratic coefficient is ~1/4-2/27~.",
  "Use denominator 108 to get ~(27-8)/108=19/108~.");
ask("Check a combined probability","For ~G(t)=2/((2-t)(3-t))~, find ~P(X\\le1)~.",
  d,start(1,1),"11/18","Add the constant and linear coefficients.",
  "They are ~1/3~ and ~1/2-2/9=5/18~.",
  "The sum is ~11/18~.");
ask("Defend the decomposition","A pupil rejects ~2/(2-t)-2/(3-t)~ as a PGF solely because of the subtraction. What must be checked?",
  d,start(1,0),"The combined coefficients and their sum","Judge the final series.",
  "The combined coefficient is ~2^{-r}(1-(2/3)^{r+1})~, positive for every non-negative integer r.",
  "The total is ~G(1)=2-1=1~, so the subtraction is consistent with a valid distribution.",["Both fractions must separately generate probabilities","The combined coefficients and their sum","Only the sign of the denominator","Only the number of terms"]);

section("Track gaps and overlapping powers",undefined,12,[21,22,24,26],
  "A factor ~1/(1-qt^2)~ produces only even powers on expansion. Multiply each numerator term separately and check which exponents coincide. In a gap the probability is zero and the cumulative probability stays constant.",
  ["A count with odd support","For ~G(t)=t(3+t^2)/(8-4t^2)~, use ~(3t+t^3)(1+t^2/2+t^4/4+\\cdots)/8~. The first coefficient is ~3/8~ at one. The cubic coefficient is ~(3/2+1)/8=5/16~. Even powers never occur."]);
ask("Recognise a gap","For ~G(t)=t(3+t^2)/(8-4t^2)~, find ~P(X=4)~.",
  e,start(4,0),0,"Identify the parity of every term.",
  "The numerator is odd in t and the denominator expands in even powers.",
  "Every resulting exponent is odd, so the coefficient at four is zero.");
ask("Find the first possible count","For ~G(t)=t(3+t^2)/(8-4t^2)~, calculate ~P(X=1)~.",
  e,start(1,0),"3/8","The denominator contributes its reciprocal constant.",
  "There is no negative power to combine with the cubic term.",
  "The linear coefficient is ~3(1/8)=3/8~.");
ask("Keep both sources","A count has PGF ~t(3+t^2)/(8-4t^2)~. What is ~P(X=3)~?",
  e,start(3,0),"5/16","A linear term times a square also contributes.",
  "In the numerator times the geometric expansion, the cubic multiplier is ~3/2+1~.",
  "Divide by eight to obtain ~5/16~.");
ask("Move to the next odd count","For ~G(t)=t(3+t^2)/(8-4t^2)~, calculate ~P(X=5)~.",
  e,start(5,0),"5/32","Combine the linear term with power four and the cubic term with power two.",
  "The multiplier before division by eight is ~3/4+1/2=5/4~.",
  "The probability is ~5/32~.");
ask("Compare neighbouring totals","For ~G(t)=t(3+t^2)/(8-4t^2)~, find ~P(X\\le4)-P(X\\le3)~.",
  e,start(4,0),0,"The difference isolates a single outcome.",
  "The only extra count is four.",
  "There is no term at that even power, so the difference is zero.");
ask("Use a tail starting in a gap","For ~G(t)=t(3+t^2)/(8-4t^2)~, calculate ~P(X\\ge5)~.",
  e,start(4,0),"5/16","Subtract the mass through four.",
  "Only one and three contribute, with sum ~3/8+5/16=11/16~.",
  "The remaining mass is ~5/16~.");
ask("Find the omitted tail","The PGF ~t(3+t^2)/(8-4t^2)~ is displayed through power eight. What probability lies beyond the display?",
  e,start(7,0),"5/64","The positive coefficients from the third onward halve at each successive odd power.",
  "Through eight the non-zero probabilities are ~3/8,5/16,5/32,5/64~.",
  "Their sum is ~59/64~, leaving ~5/64~.");

section("Transfer the method to a new series",undefined,7,[28,29,30],
  "Inspect the numerator before selecting an expansion. A support restriction can settle a question immediately. When the event is a range, list the eligible exponents and decide whether the range or its complement is shorter.",
  ["A dispenser releases pairs","The count has PGF ~H(t)=t^2/(2-t^2)~. Expand it as ~\\frac{t^2}{2}(1+t^2/2+t^4/4+\\cdots)~. Its support is 2, 4, 6 and so on. The probability of at most four is ~1/2+1/4=3/4~."]);
ask("Exit · change the parity","A dispenser count has PGF ~t^2/(2-t^2)~. Which values are possible?",
  e,start(4,1),"Positive even integers","Check the initial factor and the step between exponents.",
  "The first term is ~t^2/2~, so zero is excluded.",
  "All later powers increase by two. The support consists of positive even integers.",["All non-negative integers","Positive odd integers","All even integers including zero","Positive even integers"]);
ask("Exit · count the increments","For the dispenser with PGF ~t^2/(2-t^2)~, calculate the probability of six items.",
  e,start(6,1),"1/8","Remove the initial square and then count steps of two.",
  "Two additional steps are required, each bringing a factor of one half.",
  "The coefficient is ~(1/2)(1/2)^2=1/8~.");
ask("Exit · choose the complement","For ~H(t)=t^2/(2-t^2)~, find ~P(X>6)~.",
  e,start(6,1),"1/8","Subtract the probabilities at two, four and six.",
  "The three coefficients total ~1/2+1/4+1/8=7/8~.",
  "The infinite tail has probability ~1/8~.");

export const fsPgfExtractDeck=assemble(advancedLessons.find(l=>l.id==="fsPgfExtract")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"When two series give the same power of t, how do you make sure neither contribution is lost?",
  objective:"Choose an expansion and recover individual probabilities, ranges and tails from a PGF.",
  success:"I can select the required power, account for missing terms and confirm that a cumulative answer includes the right endpoints.",
  codes:"9231 Further Probability & Statistics · 4.5 Probability generating functions · Coefficients and ranges",
  homework:"A packaging count has PGF ~2t^2/(3-t^2)~. Derive the probability of exactly 2r items for positive integer r. Calculate the probability of at most six items. Find the smallest even cutoff with cumulative probability at least 0.99.",
  examples,notes:[
    ["Coefficient","The probability at r multiplies the power r in the expansion around zero."],
    ["Repeated factor","The coefficient in the squared geometric series includes the count of exponent pairs."],
    ["Exponential","Retain both the constant exponential factor and the factorial."],
    ["Partial fractions","Combine the signed contributions before interpreting probabilities."],
    ["Gaps","Adding an impossible count leaves the cumulative probability unchanged."]
  ]
});
