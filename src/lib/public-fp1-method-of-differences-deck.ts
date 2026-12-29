import {advancedLessons} from "./public-advanced-lessons";
import type {FP1SeriesDifferencesModel} from "./public-fp1-method-of-differences-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1SeriesDifferencesModel>();
const a="fp1SeriesAdjacentGap",b="fp1SeriesFractionScale",c="fp1SeriesDoubleGap",d="fp1SeriesTripleGap",e="fp1SeriesOddGap";
const start=(...v:number[])=>[...v,0];

section("Follow a single cancellation",undefined,10,[1,2,4],
  "If the term at index r is ~f(r)-f(r+1)~, the next term begins with the value just subtracted. In the sum from a to b all the interior copies cancel in pairs. The result is ~f(a)-f(b+1)~. This is the method of differences, also called telescoping.",
  ["Four adjacent reciprocal differences","Since ~1/r-1/(r+1)=1/[r(r+1)]~, the sum from one to four expands to ~(1-1/2)+(1/2-1/3)+(1/3-1/4)+(1/4-1/5)~. The three interior pairs cancel. The remaining difference is ~1-1/5=4/5~. With n terms from one the result is ~1-1/(n+1)=n/(n+1)~."]);
ask("Check the difference","For positive integer r, write ~1/r-1/(r+1)=c/[r(r+1)]~. Find c.",
  a,start(4,0),1,"Use a common denominator.",
  "The numerator is ~(r+1)-r~.",
  "It simplifies to one, so ~c=1~.");
ask("Identify an opposite term","In the sum of ~1/r-1/(r+1)~ from one to four, which index contributes the negative copy that cancels the positive ~1/3~?",
  a,start(4,1),2,"Inspect the denominator of the subtracted fraction.",
  "The negative copy has denominator ~r+1=3~.",
  "It comes from index two, immediately before the positive copy at three.");
ask("Count the pairs","How many pairs of equal and opposite contributions cancel when ~\\sum_{r=1}^{5}(1/r-1/(r+1))~ is expanded?",
  a,start(5,1),4,"The first positive and final negative contributions remain.",
  "The denominators common to both rows are 2, 3, 4 and 5.",
  "Each gives one pair, so four pairs cancel.");
ask("Keep the last denominator","Evaluate ~\\sum_{r=1}^{6}\\frac1{r(r+1)}~ as a fraction.",
  a,start(6,1),"6/7","Split the term into consecutive reciprocal differences.",
  "Only the initial one and the final negative seventh remain.",
  "The answer is ~1-1/7=6/7~.");
ask("Recover the upper limit","For positive integer n, ~\\sum_{r=1}^{n}\\frac1{r(r+1)}=11/12~. Find n.",
  a,start(5,0),11,"Use the surviving negative fraction.",
  "We need ~1-1/(n+1)=11/12~, so ~1/(n+1)=1/12~.",
  "Thus ~n+1=12~ and ~n=11~.");

section("Recombine the partial fractions",undefined,10,[6,7,9,10],
  "Subtract ~1/(r+b)~ from ~1/(r+a)~. The numerator after combining is ~b-a~. For distinct a and b with non-zero denominators, a target numerator C therefore needs a multiplier ~C/(b-a)~. Check its sign as well as its magnitude.",
  ["Recover a missing half","To write ~1/[r(r+2)]~ as a difference, first combine ~1/r-1/(r+2)=2/[r(r+2)]~. Multiply both fractions by one half. At three this gives ~\\tfrac12(1/3-1/5)=1/15~, exactly the original value. Without the multiplier the result would be twice as large."]);
ask("Solve for a multiplier","Find A such that ~\\frac1{r(r+2)}=A\\left(\\frac1r-\\frac1{r+2}\\right)~ for every positive integer r.",
  b,start(3,0),"1/2","Check the numerator after recombining.",
  "The right side has numerator ~2A~ over the required denominator.",
  "Thus ~2A=1~, so ~A=1/2~.");
ask("Detect a scale error","A student replaces ~1/[r(r+2)]~ by ~1/r-1/(r+2)~. At ~r=4~, find the replacement divided by the correct value.",
  b,start(4,1),2,"Calculate the two values at four.",
  "The replacement is ~1/4-1/6=1/12~. The original is ~1/24~.",
  "The ratio is two.");
ask("Change both constants","Find C in ~\\frac1{r+2}-\\frac1{r+7}=\\frac{C}{(r+2)(r+7)}~.",
  b,start(5,0),5,"Subtract the two linear factors in the correct order.",
  "The combined numerator is ~(r+7)-(r+2)~.",
  "The variable cancels and five remains.");
ask("Find both coefficients","For positive integer r, ~\\frac{6}{(r+1)(r+4)}=\\frac{A}{r+1}+\\frac{B}{r+4}~. Give A and B in order.",
  b,start(2,0),[2,-2],"Clear the denominators and compare coefficients.",
  "We have ~6=A(r+4)+B(r+1)~, giving ~A+B=0~ and ~4A+B=6~.",
  "Subtracting gives ~3A=6~, so ~A=2~ and ~B=-2~.","ordered");
ask("Reverse the subtraction","Find A so that ~\\frac5{(r+2)(r+6)}=A\\left(\\frac1{r+6}-\\frac1{r+2}\\right)~.",
  b,start(6,0),"-5/4","The fraction with the larger denominator comes first.",
  "Combining gives numerator ~A[(r+2)-(r+6)]=-4A~.",
  "The equation ~-4A=5~ gives ~A=-5/4~.");

section("Keep two boundary terms",undefined,11,[11,12,14,15],
  "In ~\\sum_{r=1}^n(1/r-1/(r+2))~, the added denominators run from one to n. The subtracted denominators run from three to ~n+2~. For ~n\\ge2~ the sum is ~1+1/2-1/(n+1)-1/(n+2)~. For a very short range, list exactly the terms present.",
  ["Four terms shifted by two","To evaluate ~\\sum_{r=1}^4 2/[r(r+2)]~, expand as ~(1-1/3)+(1/2-1/4)+(1/3-1/5)+(1/4-1/6)~. After cancellation we get ~1+1/2-1/5-1/6=17/15~. With numerator one instead of two the answer is half of this, or ~17/30~."]);
ask("Identify the last two positions","For ~\\sum_{r=1}^4(1/r-1/(r+2))~, give the denominators of the two surviving subtracted fractions in increasing order.",
  c,start(4,0),[5,6],"List the two rows of denominators.",
  "The added row contains 1 through 4. The subtracted row contains 3 through 6.",
  "Only five and six remain in the subtracted row.","ordered");
ask("Locate a later cancellation","In ~\\sum_{r=1}^{5}(1/r-1/(r+2))~, which index supplies the negative copy of ~1/5~?",
  c,start(5,0),3,"Move back two positions.",
  "The subtracted denominator is ~r+2~.",
  "Solving ~r+2=5~ gives index three.");
ask("Check a short sum","Evaluate ~\\sum_{r=1}^{1}(1/r-1/(r+2))~ directly.",
  c,start(1,0),"2/3","Only one index occurs.",
  "The displayed difference becomes ~1-1/3~.",
  "It equals ~2/3~. There is no interior pair to remove.");
ask("Restore the multiplier","Given ~\\sum_{r=1}^{4}2/[r(r+2)]=17/15~, evaluate ~\\sum_{r=1}^{4}1/[r(r+2)]~.",
  c,start(4,1),"17/30","Compare each numerator with the known sum.",
  "Each new term is half its old value.",
  "The new total is ~\\tfrac12(17/15)=17/30~.");
ask("Combine four fractions","Find ~\\sum_{r=1}^{5}2/[r(r+2)]~ as a single fraction.",
  c,start(5,0),"25/21","Keep the first two positive and last two negative contributions.",
  "The result is ~1+1/2-1/6-1/7~.",
  "With denominator 42 the numerator is ~42+21-7-6=50~, giving ~25/21~.");

section("Move the start and the shift",undefined,10,[16,17,19],
  "For a term ~f(r)-f(r+3)~, cancellation occurs three index positions apart. If at least three terms are present and the range runs from a through b, keep the added values at ~a,a+1,a+2~ and subtract those at ~b+1,b+2,b+3~.",
  ["Start at two and stop at five","The term ~3/[r(r+3)]~ is ~1/r-1/(r+3)~. From two through five, the added denominators are 2, 3, 4, 5 and the subtracted denominators are 5, 6, 7, 8. Only the fifths cancel. The result is ~1/2+1/3+1/4-1/6-1/7-1/8=109/168~."]);
ask("Name the first three survivors","For ~\\sum_{r=2}^{5}(1/r-1/(r+3))~, give the three surviving added denominators in increasing order.",
  d,start(4,0),[2,3,4],"Locate the first subtracted denominator.",
  "The added row begins at two, while the subtracted row begins at five.",
  "The first three added denominators, 2, 3 and 4, have no partners.","ordered");
ask("Find the overlap","For ~\\sum_{r=2}^{6}(1/r-1/(r+3))~, how many pairs cancel?",
  d,start(5,0),2,"Compare both intervals of denominators.",
  "The added denominators are 2 through 6 and the subtracted denominators are 5 through 9.",
  "Only five and six occur in both, giving two pairs.");
ask("Shift the starting index","Four consecutive terms ~1/r-1/(r+3)~ are added starting at ~r=4~. Give the final index and the last subtracted denominator, in order.",
  d,start(4,1),[7,10],"Count four consecutive indices including four.",
  "The final index is ~4+4-1=7~.",
  "The last subtracted denominator is ~7+3=10~.","ordered");
ask("Test the shortest full boundary","For ~\\sum_{r=2}^{4}3/[r(r+3)]~, how many fractions remain after splitting each term as ~1/r-1/(r+3)~ and cancelling equal opposites?",
  d,start(3,0),6,"Check whether the two denominator ranges overlap.",
  "The added denominators are 2, 3, 4. The subtracted denominators are 5, 6, 7.",
  "No pair cancels. All six fractions remain.");
ask("Use a scaled result","Given ~\\sum_{r=2}^{5}3/[r(r+3)]=109/168~, evaluate ~\\sum_{r=2}^{5}9/[r(r+3)]~.",
  d,start(4,0),"109/56","Use the common scale factor.",
  "The numerator has tripled in every term, so the total is ~3(109/168)~.",
  "Cancelling three gives ~109/56~.");

section("Compare denominators and indices",undefined,12,[21,22,24,26],
  "In ~1/(2r-1)-1/(2r+1)~, the denominators differ by two. Raising r by one already takes ~2r-1~ to ~2r+1~. The shift in index is therefore one. The factor needed for partial fractions and the number of surviving entries answer different questions.",
  ["Consecutive odd denominators","For ~\\sum_{r=1}^n 2/[(2r-1)(2r+1)]~, the first differences are ~1-1/3~ and ~1/3-1/5~. The final difference is ~1/(2n-1)-1/(2n+1)~. The sum is ~1-1/(2n+1)=2n/(2n+1)~. At three it equals ~6/7~."]);
ask("Measure a shift in index","For ~f(r)=1/(2r-1)~, find the positive integer h satisfying ~f(r+h)=1/(2r+1)~ for every positive integer r.",
  e,start(3,0),1,"Make the two denominators equal.",
  "We need ~2r+2h-1=2r+1~.",
  "Thus ~2h=2~, giving ~h=1~.");
ask("Find the required numerator","Combine ~1/(2r-1)-1/(2r+1)~ as a fraction with denominator ~(2r-1)(2r+1)~. What is its numerator?",
  e,start(4,0),2,"Subtract the two linear expressions.",
  "The numerator is ~(2r+1)-(2r-1)~.",
  "The terms in r cancel, leaving two.");
ask("Keep the odd endpoint","Find the final subtracted denominator in ~\\sum_{r=1}^{4}[1/(2r-1)-1/(2r+1)]~.",
  e,start(4,0),9,"Use the final index in the second fraction.",
  "The denominator is ~2r+1~.",
  "Substitution gives ~2(4)+1=9~.");
ask("Change the starting odd number","Calculate ~\\sum_{r=2}^4[1/(2r-1)-1/(2r+1)]~.",
  e,start(3,1),"2/9","Keep the first added and final subtracted contributions.",
  "They give ~1/3-1/9~.",
  "The result is ~3/9-1/9=2/9~.");
ask("Use a unit numerator","Find ~\\sum_{r=1}^5 1/[(2r-1)(2r+1)]~.",
  e,start(5,0),"5/11","The difference of the reciprocal factors has numerator two.",
  "Use half of ~1-1/11~ after cancellation.",
  "The total is ~\\tfrac12(10/11)=5/11~.");
ask("Determine the number of terms","For positive integer n, ~\\sum_{r=1}^{n}2/[(2r-1)(2r+1)]=12/13~. Find n.",
  e,start(6,0),6,"Use the remaining negative fraction.",
  "From ~1-1/(2n+1)=12/13~ we obtain ~2n+1=13~.",
  "The required number is six.");
ask("Diagnose a false boundary rule","A student keeps two initial fractions in ~\\sum_{r=2}^5[1/(2r-1)-1/(2r+1)]~ because the denominators differ by two. Why is that incorrect?",
  e,start(4,1),"An increase of one in the index already matches the next denominator","Compare the subtracted term at two with the added term at three.",
  "At two the subtraction includes ~1/5~. At three the addition includes ~1/5~.",
  "The second positive term already cancels. Just one initial positive fraction remains.",["Every term in the sum is negative","The lower limit must always be one","An increase of one in the index already matches the next denominator","Both fractions always have the same denominator"]);

section("Audit the boundary before simplifying",undefined,7,[28,29,30],
  "Recombine one difference to check the scale. Next write both ends of the expansion and match equal contributions by index. Finally check the result with a short sum so that a missing factor or an excluded first term is visible.",
  ["An offset in both factors","Evaluate ~\\sum_{r=1}^4 2/[(r+1)(r+3)]~. Splitting gives ~1/(r+1)-1/(r+3)~. The added denominators are 2 through 5, and the subtracted denominators are 4 through 7. Hence the sum is ~1/2+1/3-1/6-1/7=11/21~."]);
ask("Exit · change the start","Evaluate ~\\sum_{r=3}^5 1/[r(r+1)]~.",
  a,start(3,0),"1/6","Use consecutive reciprocal differences.",
  "The interior fractions cancel, leaving ~1/3-1/6~.",
  "This gives ~1/6~.");
ask("Exit · retain both ends","Calculate ~\\sum_{r=1}^4 2/[(r+1)(r+3)]~ as a fraction.",
  c,start(4,0),"11/21","The gap is two and the first added denominator is two.",
  "The surviving terms are ~1/2+1/3-1/6-1/7~.",
  "The first three terms combine to ~2/3~, so the answer is ~2/3-1/7=11/21~.");
ask("Exit · distinguish the two steps","For ~f(r)=1/(3r+1)~, find h so that ~f(r+h)=1/(3r+7)~ for all positive integers r.",
  e,start(4,0),2,"Track the change in the full denominator.",
  "The equation is ~3r+3h+1=3r+7~.",
  "Solving ~3h=6~ gives an index shift of two.");

export const fp1SeriesDifferencesDeck=assemble(advancedLessons.find(l=>l.id==="fp1SeriesDifferences")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"How can a gap of two between denominators produce either one or two surviving terms at each end?",
  objective:"Use partial fractions to expose differences and identify the exact boundary terms of a finite sum.",
  success:"I can check the numerator, find the shift in index and evaluate the contributions that survive cancellation.",
  codes:"9231 Further Pure Mathematics 1 · 1.3 Summation of series · Method of differences",
  homework:"For ~\\sum_{r=2}^{n}4/[(2r-1)(2r+3)]~ with ~n\\ge3~, rewrite a single term as a difference. Find the index shift and give the sum in terms of n. Check the formula by direct addition at ~n=5~.",
  examples,notes:[
    ["Scale","Recombine a pair of fractions to check its numerator."],
    ["Shift","Count the change in index required to match the next denominator."],
    ["Beginning","Keep the first added values that have no negative partners."],
    ["End","Subtract the last unmatched values."],
    ["Short sums","Write out every term if there are too few for an interior cancellation."]
  ]
});
