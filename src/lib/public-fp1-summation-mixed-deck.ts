import {advancedLessons} from "./public-advanced-lessons";
import type {FP1SeriesMixedModel} from "./public-fp1-summation-mixed-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1SeriesMixedModel>();
const a="fp1SeriesProductIndex",b="fp1SeriesReuse",c="fp1SeriesShiftedLimit",d="fp1SeriesConstantLimit",e="fp1SeriesLastTerm";
const start=(...v:number[])=>[...v,0];

section("Establish a polynomial identity",undefined,10,[1,2,4],
  "A displayed series may hide two different patterns. In ~1\\cdot2+2\\cdot5+3\\cdot8+\\cdots~, the first factors increase by one and the second increase by three. Use the index r as the first factor. The second is ~2+3(r-1)=3r-1~.",
  ["Prove the result for n products","Put ~F(n)=\\sum_{r=1}^n r(3r-1)~. Expanding and using the standard sums gives ~3n(n+1)(2n+1)/6-n(n+1)/2~. Factor out ~n(n+1)/2~. The remaining factor is ~2n~, proving ~F(n)=n^2(n+1)~. The first four products give ~2+10+24+44=80~, consistent with the result."]);
ask("Read both patterns","The products start ~1\\cdot2,2\\cdot5,3\\cdot8~. The first factors rise by one and the second factors by three. Find the fourth product.",
  a,start(4,0),44,"Use the two steps separately.",
  "The fourth first factor is four. The fourth second factor is eleven.",
  "Their product is ~4(11)=44~.");
ask("Identify the upper index","The products ~r(3r-1)~ start at one and finish with a second factor of 29. Find the final index.",
  a,start(5,0),10,"Match the second factor to 29.",
  "Solve ~3r-1=29~.",
  "This gives ~3r=30~ and ~r=10~.");
ask("Expand before summing","Let ~F(n)=\\sum_{r=1}^{n}r(3r-1)~. Write ~F(n)=a\\sum_{r=1}^n r^2+b\\sum_{r=1}^n r~ for all positive integers n. Give a and b in order.",
  a,start(3,0),[3,-1],"Distribute the first factor.",
  "The product becomes ~3r^2-r~.",
  "Linearity gives coefficients three and negative one.","ordered");
ask("Complete the proof","Suppose ~F(n)=n(n+1)[(2n+1)-1]/2~. Find c so that ~F(n)=cn^2(n+1)~ for all positive integers n.",
  a,start(6,0),1,"Simplify the bracket first.",
  "Its value is ~2n~. Multiply and cancel the two.",
  "This leaves ~n^2(n+1)~, so ~c=1~.");
ask("Deduce a nearby total","Each term ~r(3r-1)~ is replaced by ~r(3r)~ for indices one through four. How much does the total increase?",
  a,start(4,1),10,"Find the increase at index r.",
  "The difference is ~3r^2-r(3r-1)=r~.",
  "Summing the increases gives ~1+2+3+4=10~.");

section("Use the previous part",undefined,10,[6,7,9,10],
  "If asked to use the result ~F(n)=n^2(n+1)~ for the sum of ~r(3r-1)~ from one to n, insert the two prefix arguments explicitly. Check whether the lower endpoint belongs to the retained sum before simplifying.",
  ["An interval from n plus one to twice n","The required total is ~F(2n)-F(n)=4n^2(2n+1)-n^2(n+1)~. Factorising gives ~n^2(7n+3)~. For ~n=3~ this gives ~9(24)=216~. Starting at three instead of four adds ~3(8)=24~, giving 240."]);
ask("Name the prefix arguments","For ~F(m)=\\sum_{r=1}^{m} r(3r-1)~, write the total from index four through six as ~F(a)-F(b)~ with the two natural prefix endpoints. Give a and b in order.",
  b,start(3,0),[6,3],"Keep index four in the final total.",
  "Use the full sum through six.",
  "Remove only the prefix through three, giving the arguments six and three.","ordered");
ask("Substitute a double index","With ~F(m)=m^2(m+1)~, expand ~F(2n)=an^3+bn^2~. Find a and b in order.",
  b,start(4,0),[8,4],"Square the full argument first.",
  "We get ~(2n)^2(2n+1)=4n^2(2n+1)~.",
  "The expansion is ~8n^3+4n^2~.","ordered");
ask("Use the earlier identity","Given ~\\sum_{r=1}^{m} r(3r-1)=m^2(m+1)~, evaluate ~\\sum_{r=4}^{6}r(3r-1)~.",
  b,start(3,0),216,"Use the previous identity twice.",
  "The total through six is ~36(7)=252~. The total through three is ~9(4)=36~.",
  "The difference is ~252-36=216~.");
ask("Include one more product","The sum of ~r(3r-1)~ from five to eight is 496. Find the total from four to eight.",
  b,start(4,1),540,"Only the index four is missing.",
  "Its product is ~4(12-1)=44~.",
  "Adding this to 496 gives 540.");
ask("Detect a wrong starting point","Let ~F(m)=\\sum_{r=1}^{m} r(3r-1)~. A solution uses ~F(10)-F(4)~ for the sum from six to ten. By how much is the answer too large?",
  b,start(5,0),70,"Identify the extra index included.",
  "Removing the first four products retains index five.",
  "The excess is ~5(15-1)=70~.");

section("Derive a finite sum and then a limit",undefined,11,[11,12,14,15],
  "The denominator ~(r+1)(r+4)~ suggests a reciprocal difference. Verify that the numerator is three before adding. The index shift is three, so list three terms at both ends when the sum contains at least three terms.",
  ["Follow the disappearing terms","For ~n\\ge3~, summing ~3/[(r+1)(r+4)]=1/(r+1)-1/(r+4)~ from one to n gives ~S_n=1/2+1/3+1/4-1/(n+2)-1/(n+3)-1/(n+4)~. Each final reciprocal tends to zero. Thus ~S_\\infty=13/12~. Starting the series at two removes ~3/10~ and gives ~47/60~."]);
ask("Choose the hidden difference","Which expression equals ~3/[(r+1)(r+4)]~ for positive integers r?",
  c,start(4,0),"One divided by the quantity r plus one, minus one divided by the quantity r plus four","Determine the numerator by subtraction.",
  "Putting ~1/(r+1)-1/(r+4)~ over the common denominator gives ~(r+4)-(r+1)=3~.",
  "This verifies the difference in the stated order.",["One divided by the quantity r plus one, minus one divided by the quantity r plus four","The product of the two reciprocals","The sum of the two reciprocals","One divided by the quantity r plus four, minus one divided by the quantity r plus one"]);
ask("Locate the last three fractions","When ~3/[(r+1)(r+4)]~ is summed from one to five using a reciprocal difference, give the three surviving subtracted denominators in increasing order.",
  c,start(5,0),[7,8,9],"List the added and subtracted denominators.",
  "The positive denominators are 2 through 6. The negative ones are 5 through 9.",
  "The overlap contains five and six, leaving 7, 8 and 9 at the negative end.","ordered");
ask("Calculate the limiting value","Find the limit of ~1/2+1/3+1/4-1/(n+2)-1/(n+3)-1/(n+4)~ as n tends to infinity.",
  c,start(6,0),"13/12","Examine each final denominator.",
  "The three subtracted fractions tend to zero.",
  "The remaining sum is ~(6+4+3)/12=13/12~.");
ask("Make a deduction about the start","The sum to infinity of ~3/[(r+1)(r+4)]~ starting at one is ~13/12~. Find the sum starting at two.",
  c,start(4,1),"47/60","Remove just the first term.",
  "At one the term is ~3/(2\\cdot5)=3/10~.",
  "The new total is ~13/12-3/10=(65-18)/60=47/60~.");
ask("Compute an exact remainder","The partial sums of a series converge to ~13/12~. Given ~S_4=109/168~, find the remainder after four terms.",
  c,start(4,0),"73/168","Subtract the partial sum from the limit.",
  "Write ~13/12=182/168~.",
  "The difference is ~73/168~.");

section("Determine a constant from an infinite sum",undefined,10,[16,17,19],
  "For ~u_r=c/[(2r+1)(2r+3)]~, the reciprocal difference has numerator two. Use the scale factor ~c/2~. Consecutive denominators from the two rows match after a shift of one in r. Keep the unknown c until the limit has been found.",
  ["Fix the limiting value at five halves","Summing from one through n gives ~S_n=\\tfrac c2(1/3-1/(2n+3))~. Since the final fraction tends to zero, the sum to infinity is ~c/6~. To obtain ~5/2~, solve ~c/6=5/2~. This gives ~c=15~. The exact remainder is then ~15/[2(2n+3)]~."]);
ask("Identify the scale","Write ~c/[(2r+1)(2r+3)]~ as ~Ac[1/(2r+1)-1/(2r+3)]~ for every real c and positive integer r. Find A.",
  d,start(5,0),"1/2","Check the difference of the linear factors.",
  "The reciprocal difference contributes numerator two.",
  "The multiplier A must satisfy ~2A=1~, giving ~A=1/2~.");
ask("Keep the first boundary value","For ~S_n=\\tfrac c2[1/3-1/(2n+3)]~, find the limit when ~c=6~.",
  d,start(6,0),1,"Take the limit after fixing c.",
  "The subtracted fraction tends to zero.",
  "The limit is ~6/(2\\cdot3)=1~.");
ask("Determine the numerator","A series starts at one and its partial sums are ~S_n=\\tfrac c2[1/3-1/(2n+3)]~. Its sum to infinity is ~5/2~. Find c.",
  d,start(10,0),15,"Express the limiting total in terms of c.",
  "The limit is ~c/6~, so ~c/6=5/2~.",
  "Multiplication by six gives ~c=15~.");
ask("Change the original condition","Find c if ~\\sum_{r=0}^{\\infty}c/[(2r+1)(2r+3)]=5/2~.",
  d,start(5,1),5,"Now the first surviving denominator is one.",
  "The sum through n is ~\\tfrac c2[1-1/(2n+3)]~, with limit ~c/2~.",
  "Equating to ~5/2~ gives ~c=5~.");
ask("Check the finite result","For ~c=15~, find ~S_1~ if ~S_n=\\tfrac c2[1/3-1/(2n+3)]~.",
  d,start(15,0),1,"Keep the term that disappears only in the limit.",
  "We have ~S_1=\\tfrac{15}{2}(1/3-1/5)~.",
  "The difference is ~2/15~, giving one.");

section("Translate accuracy into a minimum",undefined,12,[21,22,24,26],
  "For a positive series with sum to infinity ~5/2~ and remainder ~R_n=15/[2(2n+3)]~, the error decreases as n increases. Distinguish a strict tolerance from one that allows equality. Use the exact remainder to justify the first acceptable index.",
  ["Compare adjacent candidates","For ~R_n<1/2~, multiply through by the positive denominator. The inequality becomes ~15<2n+3~, so ~n>6~. At six the error equals one half and at seven it is ~15/34~. Therefore seven is the least valid index. With equality allowed the answer would be six."]);
ask("Find the equality case","For ~R_n=15/[2(2n+3)]~, find the index n giving exactly ~1/2~.",
  e,start(6,0),6,"Compare twice the remainder with one.",
  "Equality requires ~2n+3=15~.",
  "Solving gives ~n=6~.");
ask("Confirm a strict pass","Evaluate ~15/[2(2n+3)]~ at ~n=7~ as a reduced fraction.",
  e,start(7,0),"15/34","Calculate the inner bracket first.",
  "The bracket is ~2(7)+3=17~.",
  "The denominator is 34, so the fraction is ~15/34~.");
ask("Allow equality","Find the least positive n such that ~15/[2(2n+3)]\\le1/2~.",
  e,start(6,1),6,"Multiply through by the positive denominator.",
  "We require ~15\\le2n+3~, giving ~n\\ge6~.",
  "At six equality holds. The denominator is smaller at earlier indices, so six is the minimum.");
ask("Tighten the tolerance","Find the least positive n giving ~15/[2(2n+3)]<1/4~.",
  e,start(8,0),14,"Keep the comparison strict.",
  "The condition gives ~60<4n+6~, hence ~n>13.5~.",
  "At thirteen the denominator is 58 and at fourteen it is 62. Since it increases, fourteen is the first pass.");
ask("Recover the partial sum","Given the limit ~5/2~ and remainder ~15/[2(2n+3)]~, find the partial sum at ~n=6~.",
  e,start(9,0),2,"The partial sum is the limit minus the remainder.",
  "At six the remainder is ~15/30=1/2~.",
  "This leaves ~5/2-1/2=2~.");
ask("Link a total to a bound","A series starts at one and ~S_n=5/2-15/[2(2n+3)]~. Find the least integer n for which ~S_n>2~.",
  e,start(10,0),7,"Rewrite the target as a condition on the remainder.",
  "It requires ~15/[2(2n+3)]<1/2~, so ~n>6~.",
  "Six gives exactly two. Seven gives more than two, so the answer is seven.");
ask("Identify a complete justification","A decreasing positive error must be less than a given threshold. Which evidence proves that a proposed index greater than one is the least valid index?",
  e,start(5,1),"The proposed index passes and its predecessor fails","Use the monotonicity of the error.",
  "If the previous index fails, every earlier error is at least as large and also fails.",
  "Together with a pass at the proposed index, this proves minimality.",["The index is a positive integer","The error eventually tends to zero","The following index also works","The proposed index passes and its predecessor fails"]);

section("Explain how the parts fit",undefined,7,[28,29,30],
  "A proof should connect the summand to the finite total. A deduction should show how the preceding result is used. A convergence argument needs the limit of the partial sums. An accuracy statement needs the remaining tail and the correct starting index.",
  ["Change the initial index once more","Suppose the same term ~15/[(2r+1)(2r+3)]~ is now summed from two. Removing its first term one reduces the limit from ~5/2~ to ~3/2~. At a fixed upper index n the tail is unchanged. To obtain a tail less than one half still requires upper index seven, but the new sum contains only six terms."]);
ask("Exit · reuse a formula","Given ~F(m)=\\sum_{r=1}^m r(3r-1)=m^2(m+1)~, evaluate the sum from five to eight inclusive.",
  b,start(4,0),496,"Use the prefix through four.",
  "The difference is ~F(8)-F(4)=64(9)-16(5)~.",
  "The value is ~576-80=496~.");
ask("Exit · delete the first term","The series ~\\sum_{r=1}^\\infty 15/[(2r+1)(2r+3)]~ sums to ~5/2~. Find the sum starting at two.",
  d,start(15,0),"3/2","Calculate the term at one directly.",
  "Its value is ~15/(3\\cdot5)=1~.",
  "The new limit is ~5/2-1=3/2~.");
ask("Exit · report the term count","A partial sum begins at index two and has tail ~15/[2(2n+3)]~ after the upper index n. Find the least number of terms giving error less than one half.",
  e,start(7,0),6,"Obtain the upper index before counting terms.",
  "The inequality gives ~n>6~, so the smallest upper index is seven.",
  "From two through seven the count is ~7-2+1=6~.");

export const fp1SeriesMixedDeck=assemble(advancedLessons.find(l=>l.id==="fp1SeriesMixed")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"Which part of a solution changes when a series starts one term later and the upper index stays fixed?",
  objective:"Choose a summation method, establish a finite result and use it to answer related questions about limits and accuracy.",
  success:"I can justify the method, show the intermediate algebra and distinguish the last index from the number of terms.",
  codes:"9231 Further Pure Mathematics 1 · 1.3 Summation of series · Linked problems",
  homework:"For ~u_r=c/[(3r-1)(3r+2)]~ starting at one, derive the finite sum and choose c to give a limiting sum of four. Find the exact remainder. Determine the least number of terms for the error to be strictly below one tenth.",
  examples,notes:[
    ["Pattern","Verify that the index generates both factors of the term."],
    ["Deduction","Use the established prefix result with the correct arguments."],
    ["Differences","Recombine one pair of partial fractions to verify its scale."],
    ["Limit","Evaluate the finite expression before taking the limit."],
    ["Accuracy","Test the boundary index and report the quantity requested."]
  ]
});
