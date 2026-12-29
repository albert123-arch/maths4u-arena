import {advancedLessons} from "./public-advanced-lessons";
import type {FP1SeriesLimitsModel} from "./public-fp1-summation-limits-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1SeriesLimitsModel>();
const a="fp1SeriesInclusive",b="fp1SeriesPrefix",c="fp1SeriesMiddle",d="fp1SeriesHence",e="fp1SeriesReindex";
const start=(...v:number[])=>[...v,0];

section("Count the terms that remain",undefined,10,[1,2,4],
  "For integers ~a\\le b~, the list from a through b contains ~b-a+1~ integers. The difference of the limits counts gaps. Including the first position adds one. A constant c contributes ~c(b-a+1)~ to the sum, even if one limit is negative.",
  ["Cross zero without losing a term","In ~\\sum_{r=-2}^{4}(r+4)~, the indices are ~-2,-1,0,1,2,3,4~. There are seven terms. Opposite indices cancel in the sum of r, leaving ~3+4=7~. The constant contributes ~7(4)=28~. The answer is 35, also the sum of the integers from two through eight."]);
ask("Meet at one index","Find ~\\sum_{r=6}^{6}4~.",
  a,start(6,0),4,"List the possible values of the index.",
  "The equal limits allow just ~r=6~.",
  "One copy of the constant contributes four.");
ask("Count across zero","How many terms are in ~\\sum_{r=-2}^{6}u_r~ if a term is included for every integer index?",
  a,start(-2,0),9,"Include both endpoints and zero.",
  "There are ~6-(-2)=8~ gaps.",
  "Add the first position to obtain nine terms.");
ask("Start at zero","Calculate ~\\sum_{k=0}^{7}4~.",
  a,start(0,1),32,"Check whether the index zero contributes.",
  "The index takes eight values and the constant at zero is still four.",
  "The sum is ~8(4)=32~.");
ask("Use a symbolic lower limit","For positive integer n, how many terms occur in ~\\sum_{r=n+2}^{n+8}v_r~?",
  a,start(2,0),7,"Subtract the complete lower expression.",
  "The gap count is ~(n+8)-(n+2)=6~.",
  "Including both endpoints gives seven.");
ask("Recover the starting index","For integer a, ~\\sum_{r=a}^7 4=20~. Find a.",
  a,start(1,1),3,"Divide the total by the value of each term.",
  "The sum contains five terms, so ~7-a+1=5~.",
  "Solving ~8-a=5~ gives ~a=3~.");

section("Remove the prefix before the lower limit",undefined,10,[6,7,9,10],
  "For positive integers ~a\\le b~, define ~F(m)=\\sum_{r=1}^m u_r~ and ~F(0)=0~. The required total from a to b is ~F(b)-F(a-1)~. Removing ~F(a)~ would discard the first wanted term as well.",
  ["Add only the final five squares","Use ~Q_m=m(m+1)(2m+1)/6~. Then ~\\sum_{r=4}^8 r^2=Q_8-Q_3=204-14=190~. The subtracted part contains only the squares at one, two and three. Direct addition of ~16+25+36+49+64~ checks the answer."]);
ask("Find the cutoff","Let ~F(m)=\\sum_{r=1}^m u_r~. Write ~\\sum_{r=4}^8 u_r=F(8)-F(c)~ for any sequence. Find c.",
  b,start(4,0),3,"Stop the removed part immediately before four.",
  "The unwanted indices are one, two and three.",
  "The final unwanted index is three, so ~c=3~.");
ask("Keep the lower endpoint","Calculate ~\\sum_{r=5}^8 r^2~ using ~Q_8=204~ and the first four squares.",
  b,start(5,0),174,"The square at five belongs in the answer.",
  "Remove ~1+4+9+16=30~.",
  "The total is ~204-30=174~.");
ask("Switch from squares to cubes","Find ~\\sum_{r=4}^8 r^3~ using ~\\sum_{r=1}^m r^3=[m(m+1)/2]^2~.",
  b,start(4,1),1260,"Form the cube sums through eight and through three.",
  "They are ~36^2=1296~ and ~6^2=36~.",
  "Their difference is ~1296-36=1260~.");
ask("Quantify an error","Someone uses ~Q_8-Q_6~ instead of ~Q_8-Q_5~ to sum the squares from six to eight. By how much is the answer too small? Here ~Q_m~ is the sum of squares through m.",
  b,start(6,0),36,"Identify the first wanted term that was discarded.",
  "The incorrect subtraction removes the index six along with all earlier terms.",
  "The difference between the correct and incorrect totals is ~Q_6-Q_5=6^2=36~.");
ask("Set the empty prefix","For ~F(m)=\\sum_{r=1}^m u_r~, what value must ~F(0)~ have so that ~F(b)-F(0)~ gives the full sum from one to b?",
  b,start(1,0),0,"No terms precede the first term.",
  "The full sum must remain ~F(b)~ after the subtraction.",
  "The removed total is therefore zero.");

section("Compare two moving endpoints",undefined,11,[11,12,14,15],
  "The range from ~n+1~ to ~2n~ contains n terms. Starting at n instead gives ~n+1~ terms. Both end at the same index. With ~T_m=m(m+1)/2~, the difference between the corresponding sums of r is exactly n.",
  ["Keep the first term of the second block","For positive integer n, ~\\sum_{r=n+1}^{2n} r=T_{2n}-T_n~. This is ~n(2n+1)-n(n+1)/2=n(3n+1)/2~. Starting at n adds n and gives ~3n(n+1)/2~. At ~n=3~ the two answers are 15 and 18."]);
ask("Count a moving block","For ~n=3~, give the first index and then the number of terms in ~\\sum_{r=n+1}^{2n}r~.",
  c,start(3,0),[4,3],"Substitute into both limits.",
  "The first index is four and the last is six.",
  "The indices four, five and six give three terms.","ordered");
ask("Keep the extra index","Evaluate ~\\sum_{r=n}^{2n} r~ at ~n=4~.",
  c,start(4,1),30,"Start at four and include eight.",
  "The full sum through eight is 36. The removed sum through three is six.",
  "The required total is ~36-6=30~.");
ask("Find a symbolic coefficient","If ~\\sum_{r=n+1}^{2n}r=n(an+1)/2~ for every positive integer n, find a.",
  c,start(5,0),3,"Subtract the sum through n from the sum through twice n.",
  "The difference is ~[2n(2n+1)-n(n+1)]/2~.",
  "Simplifying gives ~n(3n+1)/2~, so ~a=3~.");
ask("Compare two sums of squares","At ~n=6~, find ~\\sum_{r=n}^{2n} r^2-\\sum_{r=n+1}^{2n}r^2~.",
  c,start(6,1),36,"Look for terms appearing in only one sum.",
  "Every term above n cancels.",
  "Only ~n^2~ remains. Its value is 36.");
ask("Change the lower formula","Let ~Q_m=\\sum_{r=1}^m r^2~. Which prefix should be removed from ~Q_{2n}~ to obtain the square sum from ~n~ through ~2n~ for ~n\\ge2~?",
  c,start(5,1),"The prefix through n minus one","The term at n must stay.",
  "All indices from one through ~n-1~ come before the required block.",
  "Remove ~Q_{n-1}~ to keep the index n.",["The prefix through n","The prefix through n minus one","The prefix through n plus one","The prefix through twice n minus one"]);

section("Use a result already established",undefined,10,[16,17,19],
  "Suppose a previous part gives ~F(m)=\\sum_{r=1}^m r(r+1)=m(m+1)(m+2)/3~. To obtain a related sum, substitute each endpoint into the known result. Keep its factors intact when they appear in both totals.",
  ["An interval with three products","For ~\\sum_{r=n+1}^{n+3}r(r+1)~, use ~F(n+3)-F(n)~. With ~n=2~, this is ~F(5)-F(2)=70-8=62~. Directly the products are ~3(4),4(5),5(6)~, also totalling 62. The lower limit determines which prefix is subtracted."]);
ask("Use a known formula","Given ~F(m)=m(m+1)(m+2)/3~, calculate ~F(5)~ and ~F(2)~ in that order.",
  d,start(2,0),[70,8],"Substitute each integer separately.",
  "The first value is ~5(6)(7)/3=70~.",
  "The second value is ~2(3)(4)/3=8~.","ordered");
ask("Change both arguments","Using ~F(m)=\\sum_{r=1}^m r(r+1)=m(m+1)(m+2)/3~, calculate ~\\sum_{r=4}^6 r(r+1)~.",
  d,start(3,0),92,"Use the result through six and remove the result through three.",
  "We have ~F(6)=112~ and ~F(3)=20~.",
  "Their difference is ~112-20=92~.");
ask("Restore a product","For ~F(m)=\\sum_{r=1}^m r(r+1)~, a trial total for indices five through seven is ~F(7)-F(5)~. What value must be added back?",
  d,start(4,1),30,"Find the first wanted index discarded by the trial.",
  "Index five was removed, even though it belongs in the sum.",
  "Its product is ~5(6)=30~.");
ask("Factor adjacent results","Let ~F(m)=m(m+1)(m+2)/3~. Write ~F(n+2)-F(n)=(n+2)(an+b)~ for all positive integers n. Give a and b in order.",
  d,start(5,0),[2,4],"Factor out ~n+2~ before expanding.",
  "The remaining expression is ~[(n+3)(n+4)-n(n+1)]/3~.",
  "It simplifies to ~(6n+12)/3=2n+4~, giving two and four.","ordered");
ask("Check the general three-term result","For positive integer n, the sum of ~r(r+1)~ from ~n+1~ to ~n+3~ is ~3n^2+15n+c~. Find c.",
  d,start(6,0),20,"Expand the three products and collect their constants.",
  "The constant terms are ~1(2)~, ~2(3)~ and ~3(4)~.",
  "Their sum is ~2+6+12=20~.");

section("Reindex without changing the terms",undefined,12,[21,22,24,26],
  "To start the sum ~\\sum_{r=3}^{n+2}(r+1)^2~ at one, put ~k=r-2~. Then ~r=k+2~. Change both endpoints and substitute inside the expression. Check the first and last terms in both versions.",
  ["Match each original term","The lower index three becomes one, and the upper index ~n+2~ becomes n. Since ~r+1=k+3~, the sum becomes ~\\sum_{k=1}^n(k+3)^2~. At four terms the original bases are 4, 5, 6 and 7, giving ~16+25+36+49=126~. Retaining the old expression would start at the wrong base."]);
ask("Translate the limits","In ~\\sum_{r=3}^{10}(r+1)^2~, set ~k=r-2~. Give the new lower and upper indices in order.",
  e,start(4,0),[1,8],"Apply the same shift to both endpoints.",
  "The lower index becomes ~3-2=1~.",
  "The upper index becomes ~10-2=8~.","ordered");
ask("Translate the summand","If ~k=r-2~, write ~(r+1)^2~ as ~(k+c)^2~ for all r. Find c.",
  e,start(3,0),3,"Solve for r before substituting.",
  "Since ~r=k+2~, add one to get ~r+1=k+3~.",
  "The constant inside the new square is three.");
ask("Detect a changed first term","The original first term of ~\\sum_{r=3}^{6}(r+1)^2~ is compared with the first term of the incorrect replacement ~\\sum_{k=1}^{4}(k+1)^2~. Find the original first term minus the replacement first term.",
  e,start(4,1),12,"Use the lower limits separately.",
  "The original gives ~4^2=16~. The replacement gives ~2^2=4~.",
  "The difference is ~16-4=12~.");
ask("Check the final base","Rewrite ~\\sum_{r=3}^{7}(r+1)^2~ using ~k=r-2~. What is the final base being squared in the new expression?",
  e,start(5,0),8,"The upper value of k is five.",
  "The new expression is ~(k+3)^2~.",
  "At five the base is eight, as it was in the original sum.");
ask("Measure the total error","Compare ~\\sum_{k=1}^4(k+3)^2~ with ~\\sum_{k=1}^4(k+1)^2~. Find the first total minus the second.",
  e,start(4,1),72,"The two sums have some square terms in common.",
  "The first sum runs from ~4^2~ to ~7^2~. The second runs from ~2^2~ to ~5^2~.",
  "Cancel the common terms to get ~6^2+7^2-2^2-3^2=72~.");
ask("Choose a shift from zero","A sum has indices from four through nine inclusive. If the new index is ~k=r-4~, give its upper limit and then its number of terms.",
  e,start(6,0),[5,6],"The new lower limit is zero.",
  "The upper limit becomes ~9-4=5~.",
  "The values zero through five give six terms.","ordered");
ask("Generalise the substitution","For positive integers ~a\\le b~, let ~k=r-a+1~ in a sum from a through b. Which expression replaces r inside the summand?",
  e,start(7,0),"The new index plus a minus one","Rearrange the definition of k.",
  "Adding ~a-1~ to both sides gives ~k+a-1=r~.",
  "The first new index one then gives the original index a, confirming the shift.",["The new index plus a","The new index minus a plus one","The new index plus a minus one","The original upper limit minus the new index"]);

section("Choose a check at the boundary",undefined,7,[28,29,30],
  "A short range can be checked by direct addition. For a symbolic formula, compare the smallest permitted value with a direct sum. The number of terms, first term and final term must all agree, especially after a change of index.",
  ["Check a range beginning at n","For ~\\sum_{r=n}^{n+2}r^2~, subtract ~Q_{n-1}~ from ~Q_{n+2}~, with ~Q_0=0~. Alternatively expand the three terms to get ~3n^2+6n+5~. At one the sum is ~1+4+9=14~, matching the formula."]);
ask("Exit · keep the endpoint","Find the number of terms in ~\\sum_{r=4}^{8}r^2~ and then the sum of the terms.",
  c,start(4,1),[5,190],"Compute the count and total separately.",
  "The count is ~8-4+1=5~.",
  "The total is ~204-(1+4+9)=190~.","ordered");
ask("Exit · apply the earlier result","Given ~F(m)=\\sum_{r=1}^m r(r+1)=m(m+1)(m+2)/3~, find the sum from index five to index seven inclusive.",
  d,start(4,0),128,"Select the two prefix arguments.",
  "They are seven and four, giving ~F(7)=168~ and ~F(4)=40~.",
  "The required sum is ~168-40=128~.");
ask("Exit · finish a reindexing","Set ~k=r-2~ in ~\\sum_{r=3}^5(r+1)^2~. Evaluate the resulting three-term sum.",
  e,start(3,0),77,"Use the new bases ~k+3~.",
  "At indices one through three the bases are four, five and six.",
  "The sum is ~16+25+36=77~.");

export const fp1SeriesLimitsDeck=assemble(advancedLessons.find(l=>l.id==="fp1SeriesLimits")!,groups,cards,{model:a,seed:start(6,0)},{
  hook:"How can changing a single endpoint lose a whole term even when the formulas for the sums are correct?",
  objective:"Count inclusive intervals, use a known prefix sum and reindex without changing the original terms.",
  success:"I can identify the final excluded index, check a symbolic endpoint and translate the summand together with both limits.",
  codes:"9231 Further Pure Mathematics 1 · 1.3 Summation of series · Different limits",
  homework:"Use ~Q_m=m(m+1)(2m+1)/6~ to express the sum of squares from ~n+1~ through ~2n~ as a difference. Factor the result and check it at three. Reindex the original sum to start at one and explain which term would be added if the lower limit became n.",
  examples,notes:[
    ["Count","For integer limits a through b, include both endpoints."],
    ["Cutoff","Subtract the prefix ending one before the lower limit."],
    ["Moving limits","A change in the lower limit can change both the count and the sum."],
    ["Known result","Insert the appropriate arguments in the previously proved formula."],
    ["Reindexing","Check the first and last terms after substitution."]
  ]
});
