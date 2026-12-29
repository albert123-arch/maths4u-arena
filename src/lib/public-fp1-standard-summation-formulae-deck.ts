import {advancedLessons} from "./public-advanced-lessons";
import type {FP1SeriesPowerSumsModel} from "./public-fp1-standard-summation-formulae-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1SeriesPowerSumsModel>();
const a="fp1SumIndex",b="fp1SumPair",c="fp1SumCubeBorder",d="fp1SumCubicParts",e="fp1SumRecover";
const start=(...v:number[])=>[...v,0];

section("Read the limits before adding",undefined,10,[1,2,4],
  "A sequence lists terms. A series adds them. In ~\\sum_{r=1}^n u_r~, the index r runs through the integers from one to n while n stays fixed. Write ~T_n=\\sum_{r=1}^n r=n(n+1)/2~. A constant c is included n times, so ~\\sum_{r=1}^n c=cn~.",
  ["A constant in every term","For ~S_n=\\sum_{r=1}^n(3r+2)~, the first terms are 5, 8 and 11. Split the sum to obtain ~3T_n+2n=3n(n+1)/2+2n=n(3n+7)/2~. At four this gives 38, which agrees with ~5+8+11+14~."]);
ask("Identify a single term","In ~\\sum_{r=1}^{4}(3r+2)~, what is the last term before addition?",
  a,start(4,0),14,"Read the upper limit as a value of r.",
  "The last index is four.",
  "Substitute to get ~3(4)+2=14~.");
ask("Count a repeated constant","In ~\\sum_{r=1}^{5}(3r+2)~, how much of the total comes from the constant two?",
  a,start(5,0),10,"Count the indices where the two appears.",
  "There are five terms and each contributes two.",
  "The constant contributes ~5(2)=10~.");
ask("Apply the first power sum","Find ~\\sum_{k=1}^6 3k~.",
  a,start(6,1),63,"A constant multiplier can be taken outside the sum.",
  "The integers from one to six total ~6(7)/2=21~.",
  "Multiplication by three gives 63.");
ask("Combine two sums","Find the sum of the first seven terms of the sequence ~u_r=3r+2~, starting with ~r=1~.",
  a,start(7,0),98,"Add the linear and constant contributions separately.",
  "The linear contribution is ~3(7)(8)/2=84~.",
  "The constant contributes 14, giving 98 altogether.");
ask("Recognise a dummy index","Which change always leaves ~\\sum_{r=1}^n(3r+2)~ unchanged for positive integer n?",
  a,start(3,0),"Rename r as k in the lower limit and the summand","Decide which symbol changes during the addition.",
  "Each term depends on the value of the running index, independently of its name.",
  "Renaming the index consistently leaves exactly the same terms and limits.",["Replace every r by the fixed upper limit","Rename r as k in the lower limit and the summand","Move the constant two outside the sum without multiplying it","Start at zero with the same upper limit"]);

section("Transform a product into powers",undefined,10,[6,7,9,10],
  "The square sum is ~Q_n=\\sum_{r=1}^n r^2=n(n+1)(2n+1)/6~. For a polynomial, expand each term and use addition of sums. In general, the sum of squares and the square of a sum differ.",
  ["Multiply consecutive integers","Since ~r(r+1)=r^2+r~, the required total is ~Q_n+T_n~. Taking out ~n(n+1)/6~ leaves ~2n+1+3=2(n+2)~. Thus ~\\sum_{r=1}^n r(r+1)=n(n+1)(n+2)/3~. At three the terms are 2, 6 and 12, which total 20."]);
ask("Evaluate a square sum","Calculate ~\\sum_{r=1}^{5}r^2~ using the square-sum formula.",
  b,start(5,0),55,"The third factor is twice the upper limit plus one.",
  "Substitution gives ~5(6)(11)/6~.",
  "Cancel the six to obtain 55.");
ask("Find a consecutive product sum","Work out ~\\sum_{r=1}^{4}r(r+1)~ by splitting the product.",
  b,start(4,1),40,"Add one first-power sum to one square sum.",
  "The squares total ~4(5)(9)/6=30~.",
  "The first powers total ten, giving 40.");
ask("Detect a misplaced square","Let ~T=\\sum_{r=1}^{3}r~ and ~Q=\\sum_{r=1}^{3}r^2~. Find ~T^2-Q~.",
  b,start(3,0),22,"Square only after forming T.",
  "The first sum is six and the second sum is 14.",
  "The difference is ~36-14=22~. The extra terms in the square come from products of distinct indices.");
ask("Keep a useful factor","Write ~\\sum_{r=1}^n r(r+1)=n(n+1)(n+c)/3~ for every positive integer n. Find c.",
  b,start(6,1),2,"Factor out ~n(n+1)/6~ from the expanded sum.",
  "The remaining factor is ~(2n+1)+3=2(n+2)~.",
  "Cancelling two against six leaves a denominator of three and ~c=2~.");
ask("Handle a minus sign","Calculate ~\\sum_{r=1}^5 r(r-1)~.",
  b,start(5,1),40,"Use the difference of two standard sums.",
  "The sum is ~Q_5-T_5~.",
  "The result is ~55-15=40~.");

section("See the cube sum as an area",undefined,11,[11,12,14,15],
  "The cube sum is ~C_n=\\sum_{r=1}^n r^3=n^2(n+1)^2/4=T_n^2~. In the model a square of side ~T_{n-1}~ grows to side ~T_n~. The increase in side length is n, but the increase in area is a cube.",
  ["Explain the new layer","Put ~T_0=0~. Then ~T_n-T_{n-1}=n~ and ~T_n+T_{n-1}=n^2~. The added area is ~T_n^2-T_{n-1}^2=n\\cdot n^2=n^3~. Adding the layers from one to n therefore fills a square of area ~T_n^2~."]);
ask("Find the side before the area","The square representing the first four cubes has side equal to ~1+2+3+4~. Give its side and then its area.",
  c,start(4,0),[10,100],"Use the triangular number as a length.",
  "The side is ~4(5)/2=10~.",
  "Squaring the side gives area 100.","ordered");
ask("Measure a new layer","A square of side ~T_4=10~ grows to side ~T_5=15~. What area is added?",
  c,start(5,0),125,"Subtract the two areas.",
  "The change is ~15^2-10^2~.",
  "It equals ~225-100=125=5^3~.");
ask("Explain the second factor","For ~T_n=n(n+1)/2~, simplify ~T_n+T_{n-1}~ at ~n=6~.",
  c,start(6,1),36,"The two lengths are triangular numbers with consecutive indices.",
  "Add ~6(7)/2+5(6)/2~.",
  "The result is ~21+15=36~, the square of the index.");
ask("Calculate a cube sum","Evaluate ~\\sum_{r=1}^7 r^3~.",
  c,start(7,0),784,"Find the first-power sum and square it.",
  "The triangular number is ~7(8)/2=28~.",
  "Hence the cube sum is ~28^2=784~.");
ask("Reverse the area argument","For a positive integer n, ~\\sum_{r=1}^n r^3=441~. Find n.",
  c,start(6,0),6,"Take the positive square root of the cube sum.",
  "We have ~n(n+1)/2=21~, so ~n(n+1)=42~.",
  "The positive consecutive factors are six and seven, giving ~n=6~.");

section("Factor a cubic total",undefined,10,[16,17,19],
  "For ~r(r+1)(r+2)~, expand the summand to obtain ~r^3+3r^2+2r~. Sum each power with its coefficient. Keep the factors shared by the three formulas so that the resulting polynomial in n is easier to simplify.",
  ["Collect the common factors","Summing gives ~C_n+3Q_n+2T_n~. Factor out ~n(n+1)/4~. The bracket is ~n(n+1)+2(2n+1)+4=n^2+5n+6~. Factor the quadratic to obtain ~\\sum_{r=1}^n r(r+1)(r+2)=n(n+1)(n+2)(n+3)/4~. At one both expressions give six."]);
ask("Expand the summand","In ~r(r+1)(r+2)=r^3+ar^2+br~, give a and b in order.",
  d,start(3,0),[3,2],"Start with the two brackets.",
  "Their product is ~r^2+3r+2~.",
  "Multiplication by r gives ~r^3+3r^2+2r~, so the coefficients are three and two.","ordered");
ask("Weigh the square contribution","In the sum of ~r(r+1)(r+2)~ from one to four, find the contribution from the ~3r^2~ term alone.",
  d,start(4,0),90,"Use the coefficient outside the square sum.",
  "The four squares add to ~4(5)(9)/6=30~.",
  "The contribution is three times 30, or 90.");
ask("Restore the complete total","For ~T_4=10~, ~Q_4=30~ and ~C_4=100~, evaluate ~\\sum_{r=1}^{4} r(r+1)(r+2)~.",
  d,start(4,0),210,"Use all three contributions.",
  "Expansion gives ~C_4+3Q_4+2T_4~.",
  "The total is ~100+90+20=210~.");
ask("Check a factorisation","After a common factor is removed from a sum, the bracket is ~n(n+1)+2(2n+1)+4~. Write it as ~(n+p)(n+q)~ with ~p<q~. Find p and q in order.",
  d,start(5,0),[2,3],"Expand the bracket before factoring it.",
  "The expression is ~n^2+5n+6~.",
  "Two integers with sum five and product six are two and three.","ordered");
ask("Change the last bracket","Find ~\\sum_{r=1}^4 r(r+1)(r-2)~.",
  d,start(4,1),50,"Expand again because two coefficients change.",
  "The product is ~r^3-r^2-2r~.",
  "Using the three standard sums gives ~100-30-20=50~.");

section("Recover an unknown coefficient",undefined,12,[21,22,24,26],
  "A fixed total can determine a parameter. If the parameter multiplies r, its coefficient after summation is ~T_n~. If it is a constant term on its own, its coefficient is the number of terms. Keep these roles separate.",
  ["Solve for the missing multiplier","Suppose ~\\sum_{r=1}^{5}(r^2+br+2)=110~. The square sum is 55, the linear contribution is ~15b~, and the constant contributes ten. Thus ~65+15b=110~, giving ~b=3~. A direct check gives ~6+12+20+30+42=110~."]);
ask("Separate the fixed part","In ~\\sum_{r=1}^5(r^2+br+2)~, find the contribution independent of b.",
  e,start(2,0),65,"Set b to zero temporarily.",
  "The fixed part is ~Q_5+2(5)~.",
  "It equals ~55+10=65~.");
ask("Predict a one-step change","How much does ~\\sum_{r=1}^5(r^2+br+2)~ increase when b rises by one?",
  e,start(3,0),15,"Find the change in each term.",
  "The change at index r is r itself.",
  "The total change is ~1+2+3+4+5=15~.");
ask("Recover a coefficient from a new target","Given ~\\sum_{r=1}^5(r^2+br+2)=125~, find b.",
  e,start(4,1),4,"Collect the terms depending on b.",
  "The equation is ~55+15b+10=125~.",
  "Solving gives ~b=60/15=4~.");
ask("Move the parameter","If ~\\sum_{r=1}^5(r^2+2r+c)=115~, find c.",
  e,start(6,0),6,"Here c is repeated once at each index.",
  "The equation is ~55+2(15)+5c=115~.",
  "This leaves ~5c=30~, so ~c=6~.");
ask("Explain uniqueness","Why does a given total determine at most one real b in ~\\sum_{r=1}^5(r^2+br+2)~?",
  e,start(5,0),"The total is linear in b with a non-zero coefficient","Write the total explicitly in terms of b.",
  "It simplifies to ~65+15b~.",
  "The coefficient 15 is non-zero. Distinct values of b give distinct totals.",["The total is linear in b with a non-zero coefficient","Each summand is independent of b","The upper limit must equal b","The total contains a square of b"]);
ask("Allow a fractional multiplier","Find b if ~\\sum_{r=1}^5(r^2+br+2)=87.5~. Give the answer as a fraction.",
  e,start(1,1),"3/2","Subtract the fixed part first.",
  "The remaining equation is ~15b=22.5~.",
  "Dividing by 15 gives ~b=1.5=3/2~.");
ask("Infer a coefficient from a general formula","For every positive integer n, ~\\sum_{r=1}^n(r^2+br)=n(n+1)(2n+13)/6~. Find b.",
  e,start(7,0),4,"Use the common factor ~n(n+1)/6~.",
  "The bracket on the left becomes ~2n+1+3b~.",
  "Comparing with ~2n+13~ gives ~1+3b=13~, so ~b=4~.");

section("Select the formula after expanding",undefined,7,[28,29,30],
  "First identify the index and the number of terms. Then expand the summand and group each power with its own coefficient. Check the simplest index against the result before substituting a larger limit.",
  ["A shifted square","To sum ~(2r-1)^2~ from one to n, write the total as ~4Q_n-4T_n+n~. Substitution gives ~n(4n^2-1)/3~. At one this gives one. At three the terms are 1, 9 and 25, with total 35, which agrees with the formula."]);
ask("Exit · account for every term","Evaluate ~\\sum_{r=1}^5(2r-1)^2~.",
  b,start(5,0),165,"Expand the square and count five copies of one.",
  "The sum is ~4Q_5-4T_5+5~.",
  "Substituting gives ~220-60+5=165~.");
ask("Exit · combine two powers","Find ~\\sum_{r=1}^{4}(r^3-r)~.",
  c,start(4,0),90,"Use the relation between cubes and first powers.",
  "The total is ~T_4^2-T_4~.",
  "Since ~T_4=10~, the result is ~100-10=90~.");
ask("Exit · identify a repeated constant","If ~\\sum_{r=1}^{4}(3r+c)=58~, find c.",
  e,start(3,0),7,"There are four copies of c.",
  "The linear part contributes ~3(10)=30~, leaving ~4c=28~.",
  "Divide by four to obtain seven.");

export const fp1SeriesPowerSumsDeck=assemble(advancedLessons.find(l=>l.id==="fp1SeriesPowerSums")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"Why does adding consecutive cubes build a perfect square, even though the cubes grow so quickly?",
  objective:"Use the three standard power sums and the constant rule to simplify polynomial series and determine unknown coefficients.",
  success:"I can separate a summand into powers, keep common factors and verify my result by direct addition.",
  codes:"9231 Further Pure Mathematics 1 · 1.3 Summation of series · Standard summation formulae",
  homework:"Expand ~r(r+2)^2~ and express its sum from one to n using the three standard sums. Factor the result and check it by direct addition at four. Find c if the sum of ~r(r+2)^2+c~ from one to four is 280.",
  examples,notes:[
    ["Index","The upper limit stays fixed while the running index changes."],
    ["Constant","Summing c from one to n gives nc."],
    ["Squares","Use the square sum for a sum of squares."],
    ["Cubes","Square the first-power sum to find the cube sum."],
    ["Factoring","Look for a shared factor before expanding expressions in n."]
  ]
});
