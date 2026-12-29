import {advancedLessons} from "./public-advanced-lessons";
import type {FP1SeriesAdvancedDifferencesModel} from "./public-fp1-advanced-method-of-differences-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1SeriesAdvancedDifferencesModel>();
const a="fp1SeriesMiddleFactor",b="fp1SeriesSpaced",c="fp1SeriesThreeParts",d="fp1SeriesRadical",e="fp1SeriesFourFactors";
const start=(...v:number[])=>[...v,0];

section("Keep a common factor in place",undefined,10,[1,2,4],
  "With three consecutive linear factors, try two fractions sharing the middle factor. Combining ~1/[r(r+1)]-1/[(r+1)(r+2)]~ gives numerator ~(r+2)-r=2~ over the product of all three factors. Check the numerator before using the cancellation.",
  ["Turn three factors into two","Set ~F(r)=1/[r(r+1)]~. The term ~2/[r(r+1)(r+2)]~ equals ~F(r)-F(r+1)~. Summing from one to n leaves ~1/2-1/[(n+1)(n+2)]~. At four the total is ~1/2-1/30=7/15~. Halving the numerator of every term halves the final difference too."]);
ask("Recover the numerator","For ~F(r)=1/[r(r+1)]~, write ~F(r)-F(r+1)=c/[r(r+1)(r+2)]~. Find c.",
  a,start(4,0),2,"Identify the factor missing from each denominator.",
  "The two numerators after conversion are ~r+2~ and r.",
  "Subtracting gives ~c=(r+2)-r=2~.");
ask("Find a shared factor","The denominators are ~r(r+1)~ and ~(r+1)(r+2)~. At ~r=3~, find the value of the shared linear factor.",
  a,start(3,0),4,"Identify the factor appearing in both products.",
  "The shared factor is ~r+1~.",
  "At three it equals four.");
ask("Track the final product","For ~F(r)=1/[r(r+1)]~, find the denominator of the final subtracted fraction in ~\\sum_{r=1}^5 [F(r)-F(r+1)]~.",
  a,start(5,0),42,"The last subtracted fraction has index six.",
  "It is ~F(6)=1/[6(7)]~.",
  "The denominator is 42.");
ask("Adjust the scale","Calculate ~\\sum_{r=1}^4 1/[r(r+1)(r+2)]~ as a fraction.",
  a,start(4,1),"7/30","The difference of adjacent two-factor reciprocals has numerator two.",
  "Use half of ~1/2-1/30=7/15~.",
  "The required total is ~7/30~.");
ask("Reverse an endpoint","For positive integer n, ~\\sum_{r=1}^n 2/[r(r+1)(r+2)]=27/56~. Find n.",
  a,start(6,0),6,"Use the surviving first fraction one half.",
  "The final subtracted fraction equals ~1/2-27/56=1/56~.",
  "Since ~(n+1)(n+2)=56=7(8)~, the positive solution is six.");

section("Change the spacing of the factors",undefined,10,[6,7,9,10],
  "For ~r(r+2)(r+4)~, try ~G(r)=1/[r(r+2)]~. The second denominator uses ~r+2~ and ~r+4~, giving ~G(r+2)~. Subtraction leaves numerator four. Since the shift is two, look for two boundary products on each side.",
  ["Four terms with a two-place shift","From one to four the differences ~G(r)-G(r+2)~ leave ~G(1)+G(2)-G(5)-G(6)~. Substitution gives ~1/3+1/8-1/35-1/48~. With denominator 1680 the numerator is ~560+210-48-35=687~. The sum is ~229/560~."]);
ask("Choose the shift","For ~G(r)=1/[r(r+2)]~, find h so that ~G(r+h)=1/[(r+2)(r+4)]~ for all positive integers r.",
  b,start(4,0),2,"Compare the first factor in each product.",
  "The shift must move r to ~r+2~.",
  "This gives ~h=2~ and the second factor also moves correctly.");
ask("Check the spacing factor","Write ~1/[r(r+2)]-1/[(r+2)(r+4)]~ as one fraction with denominator ~r(r+2)(r+4)~. Find its numerator.",
  b,start(3,0),4,"The middle factor is common.",
  "After clearing the denominators, the numerator is ~(r+4)-r~.",
  "The result is four.");
ask("Retain the final pair","With ~G(r)=1/[r(r+2)]~, which two indices of G survive with negative signs in ~\\sum_{r=1}^5[G(r)-G(r+2)]~? Give them in increasing order.",
  b,start(5,0),[6,7],"Compare the positive and negative index ranges.",
  "The positive range ends at five. The negative range runs from three through seven.",
  "The unmatched negative indices are six and seven.","ordered");
ask("Evaluate a short shifted sum","Find ~\\sum_{r=1}^3 4/[r(r+2)(r+4)]~ as a fraction.",
  b,start(3,0),"163/420","Use ~G(r)-G(r+2)~ with ~G(r)=1/[r(r+2)]~.",
  "The surviving values are ~1/3+1/8-1/24-1/35~.",
  "Combining gives ~5/12-1/35=163/420~.");
ask("Move the lower limit","For ~G(r)=1/[r(r+2)]~, find the sum of the two surviving positive fractions in ~\\sum_{r=2}^5[G(r)-G(r+2)]~.",
  b,start(4,1),"23/120","Use the first two indices in the added range.",
  "They give ~G(2)+G(3)=1/8+1/15~.",
  "With denominator 120 this is ~23/120~.");

section("Organise three partial fractions",undefined,11,[11,12,14,15],
  "To split ~6/[r(r+1)(r+3)]~, write ~A/r+B/(r+1)+C/(r+3)~. Multiply through first. In the resulting polynomial identity, substituting ~0,-1,-3~ isolates one coefficient at a time. These substitutions are valid in the cleared identity even though the original fractions are undefined there.",
  ["Match a denominator across three rows","The identity is ~6=A(r+1)(r+3)+Br(r+3)+Cr(r+1)~. Substitution gives ~A=2,B=-3,C=1~. Summing the three parts from one to four gives net numerators ~2,-1,-1,0,-2,1,1~ over denominators one through seven. The total is ~2-1/2-1/3-2/5+1/6+1/7=113/105~."]);
ask("Isolate the first coefficient","Given the polynomial identity ~6=A(r+1)(r+3)+Br(r+3)+Cr(r+1)~, find A.",
  c,start(4,0),2,"Set r to zero after clearing denominators.",
  "The terms involving B and C vanish.",
  "We get ~6=3A~, hence ~A=2~.");
ask("Keep the negative sign","Given ~6=A(r+1)(r+3)+Br(r+3)+Cr(r+1)~ for all r, determine B.",
  c,start(4,0),-3,"Choose the value that makes ~r+1~ zero.",
  "At ~r=-1~ only ~B(-1)(2)~ remains.",
  "Thus ~6=-2B~, so ~B=-3~.");
ask("Find the last fraction","For the identity ~6=A(r+1)(r+3)+Br(r+3)+Cr(r+1)~, find C.",
  c,start(4,0),1,"Choose the zero of ~r+3~.",
  "At ~r=-3~ the equation becomes ~6=C(-3)(-2)~.",
  "It follows that ~C=1~.");
ask("Identify an interior cancellation","For ~\\sum_{r=1}^5 [2/r-3/(r+1)+1/(r+3)]~, find the net numerator over denominator four when like denominators are collected.",
  c,start(5,0),0,"Find an index in each of the three parts.",
  "The contributions come from indices four, three and one respectively.",
  "The net numerator is ~2-3+1=0~.");
ask("Quantify a missing fraction","For ~\\sum_{r=1}^4 [2/r-3/(r+1)+1/(r+3)]~, a student leaves out the final part in every term. By how much is the trial total too small?",
  c,start(4,1),"319/420","Add only the missing fractions.",
  "Their sum is ~1/4+1/5+1/6+1/7~.",
  "Converting to denominator 420 gives ~(105+84+70+60)/420=319/420~.");

section("Reveal a difference with a conjugate",undefined,10,[16,17,19],
  "A denominator containing a sum of two square roots suggests multiplying by the corresponding difference. In ~1/(\\sqrt{r+1}+\\sqrt r)~, the product with the conjugate is ~(r+1)-r=1~. The resulting term already has the form of a difference.",
  ["Check which end is positive","The term becomes ~\\sqrt{r+1}-\\sqrt r~. Summing from four to eight gives ~(\\sqrt5-2)+(\\sqrt6-\\sqrt5)+\\cdots+(3-\\sqrt8)~. The positive root at the upper end and the negative root at the lower end remain. The result is ~3-2=1~."]);
ask("Choose the conjugate","Which factor turns ~\\sqrt{r+1}+\\sqrt r~ into one by multiplication for positive integers r?",
  d,start(3,0),"The square root of the quantity r plus one, minus the square root of r","Use a difference of squares.",
  "Keep the larger root first and change the plus sign to a minus.",
  "The product is ~(\\sqrt{r+1})^2-(\\sqrt r)^2=1~.",["The sum of the same two roots","The square root of the quantity r plus one, minus the square root of r","The square root of r, minus the square root of the quantity r plus one","The product of the two roots"]);
ask("Evaluate a radical sum","Find ~\\sum_{r=1}^3 1/(\\sqrt{r+1}+\\sqrt r)~.",
  d,start(3,0),1,"Replace each reciprocal by its conjugate difference.",
  "The surviving terms give ~\\sqrt4-\\sqrt1~.",
  "The value is ~2-1=1~.");
ask("Find the last radicand","After rationalising ~\\sum_{r=4}^8 1/(\\sqrt{r+1}+\\sqrt r)~, what number lies inside the final positive square root before simplification?",
  d,start(5,1),9,"The larger root in a term is the positive one.",
  "The upper index is eight and the positive root is ~\\sqrt{r+1}~.",
  "The radicand is ~8+1=9~.");
ask("Reverse a radical total","For a positive integer n, ~\\sum_{r=1}^n 1/(\\sqrt{r+1}+\\sqrt r)=4~. Find n.",
  d,start(6,0),24,"Use the two surviving square roots.",
  "The equation is ~\\sqrt{n+1}-1=4~, giving ~\\sqrt{n+1}=5~.",
  "Squaring gives ~n+1=25~, so ~n=24~.");
ask("Adjust for a larger root gap","In ~1/(\\sqrt{r+2}+\\sqrt r)=c(\\sqrt{r+2}-\\sqrt r)~, find c for positive r.",
  d,start(4,0),"1/2","Multiply the sum and difference of the roots.",
  "Their product is ~(r+2)-r=2~.",
  "The conjugate difference must be divided by two, so ~c=1/2~.");

section("Extend the method to four factors",undefined,12,[21,22,24,26],
  "Set ~H(r)=1/[r(r+1)(r+2)]~. Compare H at consecutive indices. The denominators share two factors. A single subtraction converts a four-factor term into two three-factor terms which cancel across adjacent indices.",
  ["Shorten a longer product","Combining ~H(r)-H(r+1)~ gives ~3/[r(r+1)(r+2)(r+3)]~ since the numerator is ~(r+3)-r~. Summing from one to n gives ~1/6-1/[(n+1)(n+2)(n+3)]~. At three this is ~1/6-1/120=19/120~."]);
ask("Count shared factors","How many linear factors occur in both ~r(r+1)(r+2)~ and ~(r+1)(r+2)(r+3)~?",
  e,start(3,0),2,"List the factors common to both products.",
  "They are ~r+1~ and ~r+2~.",
  "The count is two.");
ask("Recombine the products","For ~H(r)=1/[r(r+1)(r+2)]~, find the numerator of ~H(r)-H(r+1)~ over the product ~r(r+1)(r+2)(r+3)~.",
  e,start(4,0),3,"Use the two unshared factors.",
  "The first fraction needs multiplier ~r+3~ and the second needs r.",
  "Their difference is ~r+3-r=3~.");
ask("Use the last surviving product","After adding ~H(r)-H(r+1)~ from one through three with ~H(r)=1/[r(r+1)(r+2)]~, find the denominator of the surviving negative fraction.",
  e,start(3,0),120,"The subtracted endpoint is at four.",
  "Use ~H(4)=1/[4(5)(6)]~.",
  "The denominator is 120.");
ask("Calculate the four-factor sum","Evaluate ~\\sum_{r=1}^4 3/[r(r+1)(r+2)(r+3)]~.",
  e,start(4,0),"17/105","The endpoints are the triple products starting at one and five.",
  "The difference is ~1/6-1/210~.",
  "This equals ~34/210=17/105~.");
ask("Shift the four-factor sum","Evaluate ~\\sum_{r=2}^{4}3/[r(r+1)(r+2)(r+3)]~.",
  e,start(3,1),"31/840","Start the surviving positive fraction at two.",
  "The result is ~1/24-1/210~.",
  "With denominator 840 this is ~(35-4)/840=31/840~.");
ask("Compare two strategies","For the summand ~3/[r(r+1)(r+2)(r+3)]~, which feature makes two triple products especially useful?",
  e,start(5,0),"Consecutive triple products share two factors","Inspect the overlap before expanding.",
  "The two products share ~r+1~ and ~r+2~.",
  "Only the unshared factors appear in the new numerator, producing the required constant difference.",["The summand is a polynomial","Each denominator is a perfect square","The four factors are equal","Consecutive triple products share two factors"]);
ask("Restore the unit numerator","The sum from two through five of ~3/[r(r+1)(r+2)(r+3)]~ is ~13/336~. Find the corresponding sum with numerator one.",
  e,start(4,1),"13/1008","Compare corresponding terms, keeping every denominator fixed.",
  "The new total is one third of ~13/336~.",
  "The result is ~13/1008~.");

section("Choose the difference from the structure",undefined,7,[28,29,30],
  "Shared factors suggest a difference of products. With uneven gaps, collect partial fractions over equal denominators. With a sum of roots, check a conjugate. Always verify the single-term identity and mark the endpoints before simplifying the total.",
  ["Shift the three-factor pattern","Sum ~2/[(r+1)(r+2)(r+3)]~ from one through four. The two products in the difference start at ~r+1~ and ~r+2~. The first surviving fraction is ~1/(2\\cdot3)~ and the final subtracted fraction is ~1/(6\\cdot7)~. The difference is ~1/6-1/42=1/7~."]);
ask("Exit · identify the shifted start","In ~\\sum_{r=1}^4 2/[(r+1)(r+2)(r+3)]~, split the term into consecutive two-factor reciprocals. Give the denominator of the first surviving fraction.",
  a,start(4,0),6,"Use index one in the positive part.",
  "That fraction is ~1/[(r+1)(r+2)]~ at one.",
  "Its denominator is ~2(3)=6~.");
ask("Exit · find a boundary coefficient","In ~\\sum_{r=1}^4 [2/r-3/(r+1)+1/(r+3)]~, give the net numerator over denominator five after collecting equal denominators.",
  c,start(4,0),-2,"The first row of fractions ends at denominator four.",
  "The second row gives ~-3/5~ at four, and the third gives ~1/5~ at two.",
  "The combined numerator is ~-3+1=-2~.");
ask("Exit · find the lower limit","For an integer ~1\\le a\\le15~, the sum of ~1/(\\sqrt{r+1}+\\sqrt r)~ from a to 15 equals two. Find a.",
  d,start(5,1),4,"Rationalise and compare the surviving roots.",
  "The difference is ~\\sqrt{16}-\\sqrt a=2~.",
  "Thus ~\\sqrt a=2~, so ~a=4~.");

export const fp1SeriesAdvancedDifferencesDeck=assemble(advancedLessons.find(l=>l.id==="fp1SeriesAdvancedDifferences")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"How can a complicated denominator hide a difference in which almost every fraction disappears?",
  objective:"Recognise a hidden difference, verify it algebraically and evaluate a finite sum with products, partial fractions or radicals.",
  success:"I can choose the decomposition, align equal denominators and justify the two ends of the sum.",
  codes:"9231 Further Pure Mathematics 1 · 1.3 Summation of series · More advanced differences",
  homework:"Let ~J(r)=1/[(r+1)(r+3)]~. Combine ~J(r)-J(r+2)~ into one fraction. Sum the result from one to n for ~n\\ge2~, keeping all boundary terms. Check by direct addition at four.",
  examples,notes:[
    ["Shared factors","Compare the factors missing from each denominator."],
    ["Coefficients","Clear denominators before substituting a zero of a factor."],
    ["Columns","Add only numerators that belong to the same denominator."],
    ["Conjugate","Check the difference of the radicands and the direction of subtraction."],
    ["Endpoints","The shift in index determines which contributions survive."]
  ]
});
