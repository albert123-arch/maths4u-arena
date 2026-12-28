import {advancedLessons} from "./public-advanced-lessons";
import type {P3PartialFractionsModel} from "./public-p3-partial-fractions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3PartialFractionsModel>();
const two="p3TwoFractions",three="p3ThreeFractions",repeated="p3RepeatedFraction",quad="p3QuadraticFraction",equal="p3EqualDegree";
const start=(...v:number[])=>[...v,0];


section("Reverse the addition of fractions",undefined,9,[1,2,4],
  "Factor the denominator first. For distinct linear factors L and M use ~A/L+B/M~ when the numerator degree is smaller. Multiplying through gives the polynomial identity ~N=AM+BL~. Test the zeros of L and M in this identity only. They remain excluded from the original fraction.",
  ["Isolate each coefficient","Write ~\\frac{4x+3}{(x+2)(x-3)}~ as ~\\frac A{x+2}+\\frac B{x-3}~. Clear the factors to get ~4x+3=A(x-3)+B(x+2)~. At ~-2~, ~-5=-5A~. At 3, ~15=5B~. Thus ~A=1~, ~B=3~, with ~x\\ne-2,3~."]);
ask("Match two columns","Decompose ~\\frac{x+5}{(x-1)(x+2)}~. Give the constant numerators in the order of the factors shown.",
  two,start(0,0,0),[2,-1],"The numerator over the first factor multiplies the second factor after clearing.",
  "The identity is ~x+5=A(x+2)+B(x-1)~. At ~x=1~, ~6=3A~, so ~A=2~.",
  "At ~x=-2~, ~3=-3B~, giving ~B=-1~. Indeed ~2(x+2)-(x-1)=x+5~.","ordered");
ask("A factor beginning with 2x","Give A and B for ~\\frac{5x}{(2x+1)(x-2)}~ in the form ~\\frac A{2x+1}+\\frac B{x-2}~.",
  two,start(0,1,1),[1,2],"Use the zero of each complete linear factor.",
  "Clear to get ~5x=A(x-2)+B(2x+1)~. At ~-1/2~, ~-5/2=-5A/2~ gives ~A=1~.",
  "At 2, ~10=5B~ gives ~B=2~. The constants in ~(x-2)+2(2x+1)~ cancel.","ordered");
ask("Preserve exclusions","The fraction ~\\frac{6-x}{x(x-3)}~ is written as ~-2/x+1/(x-3)~. Which real inputs must still be excluded?",
  two,start(-2,1,2),[0,3],"Look at the denominator before clearing.",
  "The original denominator vanishes at 0 and 3. The cleared numerator ~-2(x-3)+x=6-x~ agrees for every x.",
  "Dividing back by ~x(x-3)~ is valid only away from those two inputs. Exclude 0 and 3.");
ask("Fractional numerators","Find the constants over ~x+1~ and ~x-3~, respectively, in the decomposition of ~\\frac{2x}{(x+1)(x-3)}~.",
  two,start(1,1,0),["1/2","3/2"],"The constants need not be integers.",
  "Clear to obtain ~2x=A(x-3)+B(x+1)~. At ~-1~, ~-2=-4A~, so ~A=1/2~.",
  "At 3, ~6=4B~, giving ~B=3/2~. The linear coefficients add to 2 and the constants cancel.","ordered");
ask("Spot a sign error","A pupil uses numerators 2 and 1 over ~x-1~ and ~x+2~ for ~\\frac{x+5}{(x-1)(x+2)}~. What should the second numerator be?",
  two,start(2,1,0),-1,"Match the coefficient of x.",
  "The combined numerator would be ~2(x+2)+B(x-1)~. Matching the x term requires ~2+B=1~.",
  "Hence ~B=-1~. The constant becomes ~4-B=5~, confirming the correction.");

section("Separate three distinct linear factors",undefined,10,[6,7,8,10],
  "For distinct linear factors L, M and T, use one constant over each. Clearing gives ~N=AMT+BLT+CLM~. Substituting a zero of one factor isolates its own numerator. For a check, compare the leading coefficient after expansion.",
  ["Three isolated values","Decompose ~\\frac{2x^2+x-4}{x(x+1)(x-2)}~. Label the numerators A, B, C in factor order. At 0 the identity gives ~-4=-2A~. At ~-1~ it gives ~-3=3B~. At 2 it gives ~6=6C~. Thus ~A=2,B=-1,C=1~, and their sum is the leading coefficient 2."]);
ask("Isolate the first term","For ~\\frac{x^2+9x-16}{(x-1)(x+2)(x-3)}~, what is the constant over ~x-1~?",
  three,start(0,0,0,0),1,"After clearing, use the zero of the first factor.",
  "At 1 the numerator is ~1+9-16=-6~.",
  "Only the term ~A(x+2)(x-3)~ survives there, giving ~-6=-6A~ and ~A=1~.");
ask("Complete the three terms","Give all three numerators of ~\\frac{x^2+9x-16}{(x-1)(x+2)(x-3)}~ in factor order.",
  three,start(1,0,0,0),[1,-2,2],"Use 1, −2 and 3 in the cleared identity.",
  "At 1, ~-6=-6A~. At ~-2~, ~4-18-16=15B~, giving ~A=1~ and ~B=-2~.",
  "At 3, ~9+27-16=10C~, so ~C=2~. Their sum ~1-2+2=1~ matches the square coefficient.","ordered");
ask("Keep the non-monic factor","Decompose ~\\frac{5x^2+5x+2}{(2x+1)(x-1)(x+1)}~. Give the three constant numerators in order.",
  three,start(0,1,0,1),[-1,2,1],"Use the actual values of the other two factors at each zero.",
  "At ~-1/2~, ~3/4=-3A/4~, so ~A=-1~. At 1, ~12=6B~, so ~B=2~.",
  "At ~-1~, ~2=2C~, giving ~C=1~. Check the square coefficient ~A+2B+2C=5~.","ordered");
ask("Start at zero","Find A, B and C over ~x~, ~x-1~ and ~x+2~ in the decomposition of ~\\frac{2x^2+5x-4}{x(x-1)(x+2)}~.",
  three,start(0,0,0,2),[2,1,-1],"Clear all three factors before substituting.",
  "At 0, ~-4=-2A~, giving ~A=2~. At 1, ~3=3B~, giving ~B=1~.",
  "At ~-2~, ~8-10-4=6C~, giving ~C=-1~. Adding the three contributions gives the original numerator.","ordered");
ask("A missing square term","For ~\\frac{5x+7}{(x-1)(x+2)(x+3)}~, the first two constant numerators are both 1. Find the third.",
  three,start(1,1,0,0),-2,"The combined square coefficient must be zero.",
  "The three linear factors are monic, so the square coefficient is ~1+1+C~.",
  "Set it to zero to get ~C=-2~. At ~x=-3~ the cleared identity confirms ~-8=4C~.");

section("Include both powers of a repeated factor",undefined,11,[11,12,13,14],
  "With denominator ~LR^2~ the general proper form is ~A/L+B/R+C/R^2~. The identity is ~N=AR^2+BLR+CL~. The zero of R isolates C. Use the zero of L for A and then compare a coefficient or use a third input for B.",
  ["Both powers are needed","Use ~\\frac{3x^2+4x+2}{(x-1)(x+2)^2}~. With numerators A, B, C over ~x-1~, ~x+2~, ~(x+2)^2~, substitution at 1 gives ~9=9A~. At ~-2~ it gives ~6=-3C~. Hence ~A=1,C=-2~. Comparing squares gives ~3=A+B~, so ~B=2~."]);
ask("Choose the full form","Which denominators are needed in the general proper decomposition for ~(x+1)(x-2)^2~? Select all that apply.",
  repeated,start(0,0,0,0),"x + 1|x − 2|(x − 2)²","Include each positive power up to the multiplicity.",
  "The simple factor contributes one term with denominator ~x+1~.",
  "The repeated factor contributes both ~x-2~ and ~(x-2)^2~. A mixed product is unnecessary.",
  ["x + 1","x − 2","(x − 2)²","(x + 1)(x − 2)"]);
ask("Isolate the squared term","For ~\\frac{x^2-6x+11}{(x+1)(x-2)^2}~, find the constant over ~(x-2)^2~.",
  repeated,start(0,0,1,0),1,"Substitute 2 after multiplying by the common denominator.",
  "The terms containing ~x-2~ vanish, leaving ~4-12+11=3C~.",
  "Thus ~3=3C~, giving ~C=1~.");
ask("Recover the middle constant","Decompose ~\\frac{x^2-6x+11}{(x+1)(x-2)^2}~. Give the constants over ~x+1~, ~x-2~ and ~(x-2)^2~ in order.",
  repeated,start(2,0,1,0),[2,-1,1],"Use both special inputs and compare the square term.",
  "At ~-1~, ~18=9A~, so ~A=2~. At 2, ~3=3C~, so ~C=1~.",
  "The square term gives ~A+B=1~, hence ~B=-1~. The constant is ~4A-2B+C=11~.","ordered");
ask("A repeated non-monic factor","For ~\\frac{8x^2-3x-1}{(x-2)(2x+1)^2}~, find the numerators over ~x-2~, ~2x+1~ and ~(2x+1)^2~ in order.",
  repeated,start(0,0,0,1),[1,2,-1],"The square coefficient of the first contribution is four times A.",
  "At 2, ~25=25A~, giving ~A=1~. At ~-1/2~, ~5/2=-5C/2~, giving ~C=-1~.",
  "The square coefficient requires ~4A+2B=8~, so ~B=2~.","ordered");
ask("A cancellation in the numerator","Give the constants over ~x~, ~x+1~ and ~(x+1)^2~ for ~\\frac{x-1}{x(x+1)^2}~.",
  repeated,start(-1,0,0,2),[-1,1,2],"Use zero for the missing square coefficient.",
  "At 0 the cleared equation gives ~-1=A~. At ~-1~ it gives ~-2=-C~, so ~C=2~.",
  "There is no square term. Therefore ~A+B=0~ and ~B=1~.","ordered");

section("Use a linear numerator over a quadratic",undefined,12,[16,17,18,20],
  "For a linear factor L and an irreducible real quadratic Q, use ~A/L+(Bx+C)/Q~. The polynomial identity is ~N=AQ+(Bx+C)L~. Find A at the real zero of L, then determine B and C by matching coefficients.",
  ["A quadratic without real zeros","For ~\\frac{-x^2+3x+4}{x(x^2+4)}~, clear to get ~-x^2+3x+4=A(x^2+4)+(Bx+C)x~. At 0, ~4=4A~. Compare squares and linear terms to get ~A+B=-1~ and ~C=3~. Thus ~A=1,B=-2,C=3~."]);
ask("Choose the numerator","What is the most general numerator needed over ~x^2+2~ in a proper decomposition with denominator ~(x-1)(x^2+2)~?",
  quad,start(0,0,0,0),"Bx + C","Its degree must be smaller than the quadratic degree.",
  "The quadratic has no real zeros and remains one factor. Its numerator may have degree at most one.",
  "Use ~Bx+C~. A constant alone could miss the x term, while a quadratic numerator would require division.",
  ["B only","Bx only","Bx + C","Bx² + C"]);
ask("Match square and constant","Write ~\\frac{3x^2-3x+3}{(x-1)(x^2+2)}~ as ~\\frac A{x-1}+\\frac{Bx+C}{x^2+2}~. Find A, B and C.",
  quad,start(1,0,0,0),[1,2,-1],"The constant in the identity is twice A minus C.",
  "At 1 the cleared identity gives ~3=3A~, so ~A=1~. Compare squares to get ~A+B=3~, so ~B=2~.",
  "Compare constants to get ~2A-C=3~, giving ~C=-1~. The linear coefficient ~C-B=-3~ checks.","ordered");
ask("A zero constant","Decompose ~\\frac{3x^2+4x}{(2x+1)(x^2+1)}~ as ~\\frac A{2x+1}+\\frac{Bx+C}{x^2+1}~. Find A, B and C.",
  quad,start(0,1,0,1),[-1,2,1],"The constant of the combined numerator is zero.",
  "At ~-1/2~ the cleared equation gives ~-5/4=5A/4~, so ~A=-1~.",
  "Then ~A+2B=3~ and ~A+C=0~, giving ~B=2~ and ~C=1~. Check ~B+2C=4~.","ordered");
ask("Scale the quadratic too","Find A, B and C in the decomposition of ~\\frac{2x^2-3x+8}{(x+2)(2x^2+3)}~ as ~\\frac A{x+2}+\\frac{Bx+C}{2x^2+3}~.",
  quad,start(0,0,0,2),[2,-2,1],"The square coefficient receives twice A from the first term.",
  "At ~-2~ the cleared equation gives ~22=11A~, so ~A=2~.",
  "Comparing gives ~2A+B=2~ and ~3A+2C=8~. Hence ~B=-2,C=1~ and ~2B+C=-3~.","ordered");
ask("Why a constant fails","A pupil tries ~\\frac A{x-1}+\\frac C{x^2+2}~ for ~\\frac{3x^2-3x+3}{(x-1)(x^2+2)}~. What coefficient of x is missing in the numerator over the quadratic?",
  quad,start(1,0,-1,0),2,"Use the linear zero, then inspect the leading coefficient.",
  "The zero at 1 forces ~A=1~. With only C over the quadratic, the combined square coefficient would be 1.",
  "Adding Bx changes it to ~1+B~. To reach 3, the missing coefficient is ~B=2~.");

section("Separate the whole part",undefined,11,[21,22,24],
  "When the numerator and denominator have equal degree, divide first. The quotient K is the ratio of the leading coefficients. Subtract K times the entire denominator from the numerator and decompose the proper fraction that remains.",
  ["A whole part and two fractions","For ~\\frac{x^2+2x+2}{(x-2)(x+3)}~, subtract the denominator ~x^2+x-6~ to leave ~x+8~. So ~K=1~. At 2 and ~-3~ the cleared remainder gives ~10=5A~ and ~5=-5B~. The result is ~1+\\frac{2}{x-2}-\\frac{1}{x+3}~."]);
ask("Identify the whole part","What is the constant quotient in ~\\frac{2x^2+2x-7}{(x-1)(x+2)}~?",
  equal,start(0,0,0,0),2,"Compare the leading coefficients before clearing.",
  "The denominator is ~x^2+x-2~. The leading ratio is ~2/1=2~.",
  "Subtract twice the denominator to leave ~-3~. The proper fraction therefore follows the constant 2.");
ask("Decompose the remainder","Find K, A and B when ~\\frac{2x^2+2x-7}{(x-1)(x+2)}~ is written as ~K+\\frac A{x-1}+\\frac B{x+2}~.",
  equal,start(2,0,0,0),[2,-1,1],"Remove the whole part before using the factor zeros.",
  "Subtracting ~2(x^2+x-2)~ leaves ~-3~. Thus ~K=2~ and ~-3=A(x+2)+B(x-1)~.",
  "At 1, ~-3=3A~. At ~-2~, ~-3=-3B~. Hence ~A=-1~ and ~B=1~.","ordered");
ask("Negative quotient","Write ~\\frac{-2x^2+6x+2}{(2x+1)(x-1)}~ as ~K+\\frac A{2x+1}+\\frac B{x-1}~. Give K, A and B.",
  equal,start(0,0,0,1),[-1,1,2],"Subtract the negative of the denominator.",
  "The leading ratio is ~-1~. Adding ~2x^2-x-1~ to the numerator leaves ~5x+1~.",
  "So ~5x+1=A(x-1)+B(2x+1)~. At ~-1/2~, ~-3/2=-3A/2~. At 1, ~6=3B~. Thus ~A=1,B=2~.","ordered");
ask("Opposite constants","Find K, A and B if ~\\frac{x^2+3x+6}{x(x+3)}=K+\\frac A{x}+\\frac B{x+3}~.",
  equal,start(1,1,-1,2),[1,2,-2],"The proper numerator is a non-zero constant.",
  "Subtract ~x(x+3)~ to leave 6, so ~K=1~. Now ~6=A(x+3)+Bx~.",
  "At 0, ~6=3A~. At ~-3~, ~6=-3B~. Hence ~A=2~ and ~B=-2~. Their x terms cancel.","ordered");
ask("A fractional whole part","For ~\\frac{x^2+3}{2(x-1)(x+1)}~, find K, A and B in ~K+\\frac A{x-1}+\\frac B{x+1}~.",
  equal,start(1,1,-1,0),["1/2",1,-1],"The denominator has leading coefficient 2.",
  "Subtract half the denominator to leave 4. The proper fraction is ~2/((x-1)(x+1))~.",
  "Thus ~2=A(x+1)+B(x-1)~. At 1 and ~-1~ we get ~A=1,B=-1~. Keep ~K=1/2~.","ordered");
ask("A removable factor","Write ~\\frac{x^2+x-2}{(x-1)(x+4)}~ as ~K+\\frac B{x+4}~. Enter K, B and the extra excluded value lost in cancellation.",
  equal,start(1,0,-2,0),[1,-2,1],"Factor the numerator but retain the domain of the original fraction.",
  "Since ~x^2+x-2=(x-1)(x+2)~, we have ~(x+2)/(x+4)~ away from ~1,-4~.",
  "This equals ~1-2/(x+4)~. So ~K=1,B=-2~. The cancelled factor still excludes 1.","ordered");
ask("Check an alleged identity","A pupil writes ~\\frac{x^2+4x-3}{(x+1)(x-2)}~ as ~1+\\frac2{x+1}+\\frac2{x-2}~. What should the final numerator be?",
  equal,start(1,2,2,1),3,"Remove the denominator to obtain the proper numerator.",
  "Subtract ~x^2-x-2~ to leave ~5x-1~. Thus ~5x-1=2(x-2)+B(x+1)~.",
  "The x coefficient gives ~2+B=5~, so ~B=3~. The constant is ~-4+3=-1~ as required.");

section("Rebuild and check",undefined,7,[28,29,30],
  "Choose the form before starting arithmetic. Multiply the proposed answer by the common denominator. Check all coefficients, including zeros, and retain the original excluded inputs.",
  ["Verify a quadratic numerator","Combine ~\\frac{2}{x+1}+\\frac{x+2}{x^2+3}~. The numerator is ~2(x^2+3)+(x+2)(x+1)=3x^2+3x+8~. Since ~x^2+3>0~, the sole real exclusion is ~x=-1~."]);
ask("Exit · three simple factors","Decompose ~\\frac{2x^2+10x+2}{(x+1)(x-2)(x+3)}~. Give the three constant numerators in order.",
  three,start(0,0,0,0),[1,2,-1],"Test −1, 2 and −3 in the cleared polynomial identity.",
  "At ~-1~, ~-6=-6A~. At 2, ~30=15B~. Thus ~A=1,B=2~.",
  "At ~-3~, ~-10=10C~, so ~C=-1~. The square coefficients sum to 2.","ordered");
ask("Exit · repeated factor","For ~\\frac{-x^2+x+6}{(x+1)(x-1)^2}~, give the constants over ~x+1~, ~x-1~ and ~(x-1)^2~ in order.",
  repeated,start(0,0,0,0),[1,-2,3],"The repeated zero isolates the coefficient of the squared denominator.",
  "At ~-1~, ~4=4A~. At 1, ~6=2C~. Hence ~A=1,C=3~.",
  "Comparison of squares gives ~A+B=-1~, so ~B=-2~. The constant is ~A-B+C=6~.","ordered");
ask("Exit · irreducible quadratic","Find A, B and C when ~\\frac{2x^2-5x-3}{(x-2)(x^2+1)}~ is written as ~\\frac A{x-2}+\\frac{Bx+C}{x^2+1}~.",
  quad,start(0,0,0,0),[-1,3,1],"Use the linear zero, then compare two powers.",
  "At 2 the cleared equation gives ~-5=5A~, so ~A=-1~.",
  "Comparing gives ~A+B=2~ and ~A-2C=-3~. Hence ~B=3,C=1~. The linear term ~C-2B=-5~ checks.","ordered");

export const p3PartialFractionsDeck=assemble(advancedLessons.find(l=>l.id==="p3PartialFractions")!,groups,cards,{model:repeated,seed:start(1,0,0,0)},{
  hook:"Why can a zero of the denominator reveal a coefficient even though the original fraction is undefined there?",
  objective:"Decompose rational expressions with distinct, repeated and irreducible quadratic factors, including the case of equal degrees.",
  success:"I can choose the form, isolate coefficients in a polynomial identity, and rebuild the numerator without losing restrictions.",
  codes:"9709 P3 · 3.1 Algebra · Partial fractions",
  homework:"Decompose ~\\frac{x-12}{(x-2)(x+3)}~ and ~\\frac{3x^2-6x+2}{x(x-1)^2}~. Then separate the whole part of ~\\frac{x^3+2x^2+5x+2}{x(x^2+1)}~ and decompose the proper fraction. Verify all three by recombining.",
  examples,notes:[
    ["Clear first","Substitute a factor zero only in the cleared polynomial identity."],
    ["Distinct factors","Use one constant numerator for each distinct linear factor."],
    ["Repeated factor","Include both the first and second powers of the repeated linear factor."],
    ["Quadratic","Use a linear numerator over an irreducible quadratic."],
    ["Equal degrees","Find the constant quotient before decomposing the proper fraction."]
  ]
});
