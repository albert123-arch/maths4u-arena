import {advancedLessons} from "./public-advanced-lessons";
import type {FP2LimitsOfSumsModel} from "./public-fp2-limits-of-sums-and-convergence-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2LimitsOfSumsModel>();
const a="fp2LimitsOfSumsSquare",b="fp2LimitsOfSumsLog",c="fp2LimitsOfSumsTranslate",d="fp2LimitsOfSumsOdd",e="fp2LimitsOfSumsTail";
const start=(...v:number[])=>[...v,0];

section("Shrink the width",undefined,10,[1,2,4],
  "For continuous f on ~[0,1]~, the right rectangle sum ~\\frac1n\\sum_{k=1}^n f(k/n)~ tends to ~\\int_0^1 f(x)\\,dx~. The strip width tends to zero while the interval stays fixed. For a monotone curve the endpoint sums trap the integral, with gap ~\\lvert f(1)-f(0)\\rvert/n~.",
  ["Why divide by a cube?","Rewrite ~\\sum_{k=1}^n k^2/n^3~ as ~\\frac1n\\sum_{k=1}^n(k/n)^2~. Two powers of n scale the samples and the remaining power supplies the width. The limit is ~\\int_0^1x^2\\,dx=1/3~. Swap endpoints in the model. The gap is ~1/n~, so both choices have the same limit."]);
ask("Locate the sample","A grid of n equal strips covers ~[0,1]~. For ~n=8~, enter the width and the right endpoint of strip 5.",
  a,start(4,0),["1/8","5/8"],"Step from zero in eighths.",
  "Dividing one by eight gives the width ~1/8~.",
  "The fifth right boundary is five widths from zero, giving ~5/8~.","ordered");
ask("Find the normalising power","To turn ~\\sum_{k=1}^n k^3/n^p~ into the right rectangle sum for ~x^3~ on ~[0,1]~, what is p?",
  a,start(5,1),4,"Include one factor for the width.",
  "Each height is ~(k/n)^3=k^3/n^3~.",
  "Multiplying by ~1/n~ gives ~k^3/n^4~, so ~p=4~.");
ask("Omit the final height","Evaluate ~\\lim_{n\\to\\infty}\\frac1n\\sum_{k=0}^{n-1}(k/n)^3~.",
  a,start(6,0),"1/4","These are the left endpoints.",
  "The samples cover the left ends of n strips on ~[0,1]~. The function ~x^3~ is continuous there.",
  "The limit is ~\\int_0^1x^3\\,dx=[x^4/4]_0^1=1/4~.");
ask("Retain the constant part","Find the limit of ~\\sum_{k=1}^n(2n^2+3k^2)/n^3~ as n tends to infinity.",
  a,start(7,1),3,"Divide the numerator by ~n^2~ inside the width.",
  "The summand becomes ~\\frac1n(2+3(k/n)^2)~.",
  "Integrate ~2+3x^2~ from 0 to 1 to get ~[2x+x^3]_0^1=3~.");
ask("Compare the endpoints","For ~f(x)=x^2~ on ~[0,1]~ with 20 equal strips, find the right sum minus the left sum.",
  a,start(8,1),"1/20","All interior terms cancel.",
  "The difference equals ~\\frac1{20}(f(1)-f(0))~.",
  "Substitution gives ~1/20~. This tends to zero as the number of strips increases.");

section("Extract a hidden width",undefined,10,[6,7,9,10],
  "Divide each term by the appropriate power of n to expose ~k/n~. Preserve the factor ~1/n~ for the width. Check continuity on the entire proposed interval before taking the limit.",
  ["Reciprocals in a moving block","The terms from ~1/(n+1)~ to ~1/(2n)~ sum to ~\\frac1n\\sum_{k=1}^n(1+k/n)^{-1}~. These are right rectangles for a decreasing curve, below its integral. The gap to the left sum is ~1/(2n)~. Both sums tend to ~\\int_0^1(1+x)^{-1}\\,dx=\\ln2~."]);
ask("Identify the correct height","Write ~1/(3n+k)=(1/n)f(k/n)~. Which function works?",
  b,start(4,0),"~f(x)=1/(3+x)~","Divide both terms in the denominator by n.",
  "Factoring gives ~3n+k=n(3+k/n)~.",
  "The factor left after taking out ~1/n~ is ~1/(3+k/n)~, hence ~f(x)=1/(3+x)~.",["~f(x)=1/(3x+1)~","~f(x)=1/(3+x)~","~f(x)=1/(3+nx)~"]);
ask("Evaluate a logarithmic limit","The limit of ~\\sum_{k=1}^n1/(2n+k)~ is ~\\ln A~. Find A.",
  b,start(5,1),"3/2","The integrand is the reciprocal of ~2+x~.",
  "Rewrite as the right sum for ~1/(2+x)~ on ~[0,1]~.",
  "Its integral is ~[\\ln(2+x)]_0^1=\\ln3-\\ln2=\\ln(3/2)~.");
ask("Square a denominator","Evaluate ~\\lim_{n\\to\\infty}\\sum_{k=1}^n n/(n+k)^2~.",
  b,start(8,1),"1/2","The numerator cancels one of the two factors of n.",
  "Each term is ~\\frac1n(1+k/n)^{-2}~.",
  "The integral is ~[-1/(1+x)]_0^1=1/2~.");
ask("Reveal an inverse tangent","Write the limit of ~\\sum_{k=1}^n n/(n^2+k^2)~ as ~C\\pi~. Enter C.",
  b,start(7,0),"1/4","Scale both squares in the denominator.",
  "Use ~\\frac1n(1+(k/n)^2)^{-1}~. The continuous height is ~1/(1+x^2)~.",
  "The limit is ~[\\tan^{-1}x]_0^1=\\pi/4~.");
ask("Keep a numerator variable","If ~\\lim_{n\\to\\infty}\\sum_{k=1}^n k/(n^2+k^2)=C\\ln2~, find C.",
  b,start(6,1),"1/2","The scaled numerator provides x in the integral.",
  "The limit is ~\\int_0^1x/(1+x^2)\\,dx~.",
  "Substituting ~u=1+x^2~ gives ~\\frac12\\int_1^2 du/u=\\frac12\\ln2~.");

section("Shift and stretch the grid",undefined,11,[11,12,14,15],
  "For an interval ~[a,b]~, take ~h=(b-a)/n~. The kth right sample is ~a+kh~. If the coefficient outside the sum is only a fraction of h, the limit contains that same fraction of the integral.",
  ["A factor of two","Consider ~\\frac1n\\sum_{k=1}^n(1+2k/n)^2~. The samples step by ~2/n~ from 1 towards 3. The stated coefficient is half the step. Thus the limit is ~\\frac12\\int_1^3 x^2\\,dx=(27-1)/6=13/3~. The model uses the full width and tends to ~26/3~."]);
ask("Read shifted boundaries","A right sum has samples ~x_k=2+5k/n~ for ~1\\le k\\le n~. Enter the left and right boundaries of the whole interval.",
  c,start(4,0),[2,7],"Extend the pattern to ~k=0~.",
  "The left boundary is ~x_0=2~.",
  "The final right boundary is ~x_n=2+5=7~.","ordered");
ask("Use the full width","Find the limit of ~\\frac3n\\sum_{k=1}^n(1+3k/n)^2~.",
  c,start(6,1),21,"The step and the multiplier agree.",
  "The width is ~3/n~ and the interval is ~[1,4]~.",
  "Hence ~\\int_1^4 x^2\\,dx=(64-1)/3=21~.");
ask("Use a fractional width","Find ~\\lim_{n\\to\\infty}\\frac1n\\sum_{k=1}^n(2+3k/n)^2~.",
  c,start(8,1),13,"Compare ~1/n~ with the distance between samples.",
  "This is one third of the right sum for ~x^2~ over ~[2,5]~.",
  "The limit is ~\\frac13[x^3/3]_2^5=(125-8)/9=13~.");
ask("Shift the index range","Evaluate ~\\lim_{n\\to\\infty}\\frac1n\\sum_{k=n+1}^{2n}(k/n)^2~.",
  c,start(5,0),"7/3","The left boundary is just before the first sample.",
  "The first sample is ~1+1/n~, the last is 2 and the width is ~1/n~.",
  "Integrate on ~[1,2]~ to get ~(8-1)/3=7/3~.");
ask("Read a sine grid","Evaluate ~\\lim_{n\\to\\infty}\\frac{\\pi}{3n}\\sum_{k=1}^n\\sin(k\\pi/(3n))~.",
  c,start(9,1),"1/2","Use radian measure for the sample angles.",
  "The width is ~\\pi/(3n)~ and the final sample is ~\\pi/3~.",
  "The integral is ~[-\\cos x]_0^{\\pi/3}=1-1/2=1/2~.");

section("Prove divergence with a growing lower bound",undefined,10,[16,17,19],
  "In an infinite series the terms already present stay fixed as more terms are added. Study its partial sums. To prove divergence to infinity it is enough to find a lower bound tending to infinity. A term tending to zero does not by itself prove convergence.",
  ["Odd reciprocals","Let ~S_n=\\sum_{k=0}^{n-1}1/(2k+1)~. On each unit strip of ~[0,n]~, the left height of ~1/(2x+1)~ gives the larger rectangle. Thus ~S_n>\\int_0^n dx/(2x+1)=\\frac12\\ln(2n+1)~. The bound grows without limit, so the series diverges even though its terms tend to zero."]);
ask("Tell the sequences apart","Which expression is the nth partial sum of a single fixed series with first three terms ~1,1/3,1/5~ in that order?",
  d,start(4,0),"~\\sum_{k=0}^{n-1}1/(2k+1)~","Check the starting index and whether the first term changes with n.",
  "A fixed series requires a summand independent of n. Starting at ~k=1~ in ~1/(2k+1)~ gives ~1/3~.",
  "Starting at zero and stopping at ~n-1~ includes the first n odd reciprocals beginning with one.",["~\\sum_{k=1}^n1/(n+k)~","~\\sum_{k=1}^n1/(2k+1)~","~\\sum_{k=0}^{n-1}1/(2k+1)~"]);
ask("Integrate a comparison curve","For ~S_n=\\sum_{k=0}^{n-1}1/(4k+1)~, integrating over ~[0,n]~ gives ~S_n>C\\ln(4n+1)~. Find C from the integral.",
  d,start(5,0),"1/4","Use width one and the decreasing function ~1/(4x+1)~.",
  "Left rectangles bound the integral from above. Substituting ~u=4x+1~ gives ~dx=du/4~.",
  "The integral is ~[\\ln(4x+1)/4]_0^n=\\frac14\\ln(4n+1)~.");
ask("Reject a false proof","For a positive series a student finds ~S_n<2+\\ln n~. What follows from this upper bound alone?",
  d,start(6,1),"Convergence is undecided","A growing ceiling permits bounded as well as unbounded sums.",
  "The increasing sequence ~1-1/(n+1)~ satisfies the bound and converges.",
  "The increasing sequence ~1+\\ln n~ also satisfies it and diverges. Both can be partial sums of positive series.",["The series diverges","Convergence is undecided","The series converges"]);
ask("Compare inverse roots","Use the integral of ~1/\\sqrt x~ over ~[1,n+1]~ to bound ~\\sum_{k=1}^n1/\\sqrt k~ below. What is this integral when ~n=35~?",
  d,start(7,0),10,"Integrate the power ~x^{-1/2}~.",
  "The curve is decreasing and the integral equals ~2(\\sqrt{n+1}-1)~.",
  "For 35 strips the bound is ~2(6-1)=10~. As n increases the bound diverges.");
ask("Find a persistent block","The harmonic series contains ~B_n=\\sum_{k=n+1}^{2n}1/k~. Use the smallest term to give a constant lower bound for ~B_n~.",
  d,start(8,0),"1/2","Count the terms and identify the last one.",
  "There are n terms, each at least ~1/(2n)~.",
  "Hence ~B_n\\ge n/(2n)=1/2~. A convergent series would have ~B_n=S_{2n}-S_n\\to0~.");

section("Control the infinite tail",undefined,12,[21,22,24,26],
  "For a positive decreasing continuous function f, compare each term ~f(k)~ with the areas on ~[k,k+1]~ and ~[k-1,k]~. If the integral to infinity is finite, the positive partial sums are increasing and bounded above, so they converge. The remaining sum ~R_n=\\sum_{k=n+1}^\\infty f(k)~ then lies between the integrals from ~n+1~ and n to infinity.",
  ["Certify the error for inverse squares","Use ~f(x)=1/x^2~. The first n terms sum to at most ~1+\\int_1^n x^{-2}\\,dx<2~. The series converges, and integrating the tail gives ~1/(n+1)\\le R_n\\le1/n~. After 50 terms the error is at most ~1/50~. The model shows only the first n terms of the tail, with the rest beyond the plot."]);
ask("Evaluate a moving block","Find the exact integral of ~x^{-2}~ from ~n~ to ~2n~ when ~n=8~.",
  e,start(4,0),"1/16","Use the antiderivative ~-1/x~.",
  "The block has area ~1/n-1/(2n)=1/(2n)~.",
  "At ~n=8~ this gives ~1/16~.");
ask("Enclose a remainder","For the sum of ~1/k^2~ from ~k=11~ to infinity, give the lower and upper integral bounds in that order.",
  e,start(6,1),["1/11","1/10"],"The first omitted index is 11.",
  "The smaller integral starts at 11, giving ~1/11~.",
  "The larger starts at the preceding integer, giving ~1/10~.","ordered");
ask("Require a strict guarantee","For the inverse square series, what is the least n for which the upper estimate ~1/n~ itself is strictly less than ~0.005~?",
  e,start(5,0),201,"Compare the bound itself with the target.",
  "Solve ~1/n<1/200~, obtaining ~n>200~.",
  "At 200 there is equality, so 201 is the first valid choice.");
ask("Change the power","For the series with terms ~1/k^3~, compute the upper integral estimate for the tail after 5 terms.",
  e,start(7,1),"1/50","A decreasing tail beginning at 6 uses the integral starting at 5.",
  "Evaluate ~\\int_5^\\infty x^{-3}\\,dx=[-1/(2x^2)]_5^\\infty~.",
  "The term at infinity vanishes, leaving ~1/(2\\cdot25)=1/50~.");
ask("Justify a convergence claim","The partial sums of a positive series satisfy ~S_n<7~ for every n. Why must they converge?",
  e,start(5,1),"They increase and are bounded above","What does adding the next positive term do?",
  "The terms are positive, so the partial sums increase.",
  "The common upper bound makes the increasing sequence convergent. Its actual limit may be below seven.",["They increase and are bounded above","Every term equals zero","The limit must equal seven"]);
ask("Scale the error bound","For ~\\sum_{k=1}^\\infty 6/k^3~, choose the least n such that the upper integral estimate for the remainder is at most ~1/75~.",
  e,start(8,0),15,"Integrate from n to infinity.",
  "The integral is ~3/n^2~. Requiring ~3/n^2\\le1/75~ gives ~n^2\\ge225~.",
  "The first acceptable n is 15.");
ask("Distinguish a block from the tail","For ~f(x)=x^{-2}~, compare the integral over ~[n,2n]~ with the integral over ~[n,\\infty)~. What fraction of the latter is the former?",
  e,start(10,1),"1/2","Use the same lower limit for both integrals.",
  "The finite integral is ~1/(2n)~ and the full integral is ~1/n~.",
  "Their ratio is ~1/2~. This compares the integrals, without asserting the same exact ratio for series tails.");

section("Choose the type of limit",undefined,7,[28,29,30],
  "When every term depends on n, look for a fixed interval with a shrinking step. When the sequence of terms stays fixed, bound its partial sums or a remainder. In either case state why the limit follows from the comparison.",
  ["A moving block of inverse squares","Rewrite ~n\\sum_{k=n+1}^{2n}k^{-2}~ as ~\\frac1n\\sum_{k=n+1}^{2n}(k/n)^{-2}~. The interval is ~[1,2]~ and its width is split into n equal parts. Thus the limit is ~[-1/x]_1^2=1/2~. Without the outside factor n the block tends to zero."]);
ask("Exit · Remove a scale","Evaluate ~\\lim_{n\\to\\infty}\\sum_{k=1}^n n/(2n+k)^2~.",
  b,start(5,1),"1/6","Factor ~n^2~ from the squared denominator.",
  "This leaves right rectangles for ~1/(2+x)^2~ of width ~1/n~ on ~[0,1]~.",
  "The integral is ~[-1/(2+x)]_0^1=1/2-1/3=1/6~.");
ask("Exit · Match a step","Find ~\\lim_{n\\to\\infty}\\frac2n\\sum_{k=1}^n(3+2k/n)~.",
  c,start(6,0),8,"Find the starting point and the increment between samples.",
  "This is a right sum for ~f(x)=x~ from 3 to 5 with width ~2/n~.",
  "The limit is ~[x^2/2]_3^5=(25-9)/2=8~.");
ask("Exit · Limit the remainder","In ~\\sum_{k=1}^\\infty4/k^3~, give the upper integral bound for the error after 8 terms.",
  e,start(6,1),"1/32","The next term has index 9.",
  "Compare with ~\\int_8^\\infty4x^{-3}\\,dx=[-2/x^2]_8^\\infty~.",
  "The result is ~2/64=1/32~.");

export const fp2LimitsOfSumsDeck=assemble(advancedLessons.find(l=>l.id==="fp2LimitsOfSums")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"Why can a sum of n shrinking terms have a finite nonzero limit?",
  objective:"Read a limit from a shrinking grid and use integral bounds to prove convergence or divergence of a positive series.",
  success:"I can identify the width, justify each limit and bound an infinite remainder.",
  codes:"9231 Further Pure Mathematics 2 · Integration · 2.4",
  homework:"Find the limit of ~\\sum_{k=1}^n k^4/n^5~. Find the limit of ~\\sum_{k=1}^n1/(4n+k)~. Bound the remaining sum of ~3/k^2~ after the first 30 terms by two integrals.",
  examples,notes:[
    ["Grid","On ~[a,b]~ use ~h=(b-a)/n~, with right samples ~a+kh~."],
    ["Scaling","Keep the width when simplifying the summand."],
    ["Divergence","A lower bound growing to infinity forces the sum to grow without bound."],
    ["Convergence","Increasing partial sums with a common upper bound converge."],
    ["Tail","For positive decreasing f, ~R_n\\le\\int_n^\\infty f(x)\\,dx~ when the integral is finite."]
  ]
});
