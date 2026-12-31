import {advancedLessons} from "./public-advanced-lessons";
import type {FP2PolynomialAnglesModel} from "./public-fp2-complex-polynomial-equations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2PolynomialAnglesModel>();
const a="fp2PolynomialAnglesCosine",b="fp2PolynomialAnglesFifth",c="fp2PolynomialAnglesTangent",d="fp2PolynomialAnglesReciprocal",e="fp2PolynomialAnglesDeduce";
const start=(...v:number[])=>[...v,0];

section("Read a polynomial backwards",undefined,10,[1,2,4],
  "A multiple-angle identity can turn a polynomial equation into an angle equation. Choose an interval where each allowed x corresponds to a single angle. Convert back to x and count distinct roots. If the substitution only represents part of the real line, a separate completeness argument is essential.",
  ["Three cosines for a cubic","To solve ~8x^3-6x-1=0~, put ~x=\\cos\\theta~ on ~[0,\\pi]~. Since ~4x^3-3x=\\cos3\\theta~, solve ~\\cos3\\theta=1/2~ on ~0\\le3\\theta\\le3\\pi~. The angles ~\\theta~ are ~\\pi/9,5\\pi/9,7\\pi/9~. Their cosines are distinct. Three roots exhaust the degree, so none are missing outside ~[-1,1]~."]);
ask("Recover the target","Using ~x=\\cos\\theta~, express ~12x^3-9x+2=0~ as ~\\cos3\\theta=A~. Find A.",
  a,start(1,0),"-2/3","Factor out the common multiple of the triple-angle polynomial.",
  "The equation is ~3(4x^3-3x)=-2~.",
  "Therefore ~3\\cos3\\theta=-2~, giving ~A=-2/3~.");
ask("Count the angles","For ~8x^3-6x+1=0~, take ~x=\\cos\\theta~ with ~0\\le\\theta\\le\\pi~. How many distinct angles solve the resulting equation?",
  a,start(2,0),3,"Search the full interval for the triple angle.",
  "Solve ~\\cos3\\theta=-1/2~ over ~[0,3\\pi]~. The values of ~3\\theta~ are ~2\\pi/3,4\\pi/3,8\\pi/3~.",
  "Dividing by three gives three distinct angles.");
ask("Match the greatest root","For ~8x^3-6x+1=0~, write the largest root as ~\\cos(k\\pi/9)~ with integer ~0\\le k\\le9~. Find k.",
  a,start(1,1),2,"Order the angles before ordering their cosines.",
  "The angles from ~\\cos3\\theta=-1/2~ are ~2\\pi/9,4\\pi/9,8\\pi/9~.",
  "Cosine decreases on this interval. The largest root corresponds to the smallest angle, so ~k=2~.");
ask("Deduce a product","Use the roots of ~8x^3-6x-1=0~ to evaluate ~\\cos(\\pi/9)\\cos(5\\pi/9)\\cos(7\\pi/9)~.",
  a,start(3,0),"1/8","Compare the constant term with the leading coefficient.",
  "These three cosines give ~\\cos3\\theta=1/2~, so they are precisely the three roots.",
  "Their product is minus the constant divided by 8, giving ~1/8~.");
ask("Prove completeness","Why do three distinct cosine roots settle a cubic even though a real cosine only covers ~[-1,1]~?",
  a,start(2,1),"A cubic has at most three distinct roots","Consider the maximum number of distinct zeros of the polynomial.",
  "Each distinct root contributes a linear factor, so three such factors account for degree three.",
  "The polynomial has no degree left for a fourth distinct root, inside or outside the interval.",["Every cubic root has modulus at most one","A cubic has at most three distinct roots","Cosine is periodic"]);

section("Preserve or remove zero",undefined,10,[6,7,9,10],
  "Distinguish an equation from a consequence obtained by multiplying by x. If the original equation is ~xP(x)=0~, keep zero before solving ~P(x)=0~. If instead you multiply ~P(x)=0~ by x to reveal an identity, test zero in the original equation.",
  ["Four roots from five angles","For ~P(x)=16x^4-20x^2+5~, set ~x=\\cos\\theta~. Then ~xP(x)=\\cos5\\theta~. Its zeros on ~0\\le\\theta\\le\\pi~ occur at odd multiples of ~\\pi/10~. The middle one gives ~x=0~, but ~P(0)=5~. Keep ~\\cos(k\\pi/10)~ for ~k=1,3,7,9~. These are four distinct roots."]);
ask("Evaluate the extra candidate","A learner solves ~16x^4-20x^2+5=0~ by first multiplying by x. Evaluate the original polynomial at the extra root.",
  b,start(1,0),5,"The new factor vanishes at zero.",
  "Only zero can be added solely by multiplication by x.",
  "At zero both power terms vanish. The constant 5 remains, so this candidate fails.");
ask("Retain the right indices","Every root of ~16x^4-20x^2+5=0~ is ~\\cos(k\\pi/10)~ with integer ~0<k<10~. Give the sum of the indices of all negative roots.",
  b,start(2,0),16,"The negative cosines lie beyond the angle ~\\pi/2~.",
  "From ~\\cos5\\theta=0~ the possible indices are 1, 3, 5, 7 and 9. The middle value gives zero and cannot solve the quartic.",
  "The negative roots have indices 7 and 9. Their sum of indices is 16.");
ask("Switch to sine","Use ~x=\\sin\\theta~ on ~[-\\pi/2,\\pi/2]~ to solve ~16x^4-20x^2+5=0~. Enter the two positive values of ~\\theta/\\pi~ in increasing order.",
  b,start(3,1),["1/5","2/5"],"Multiply by x and recognise ~\\sin5\\theta~.",
  "The positive solutions of ~5\\theta=m\\pi~ in the chosen range correspond to ~m=1,2~.",
  "They give ~\\pi/5~ and ~2\\pi/5~. Both have nonzero sine and satisfy the quartic.","ordered");
ask("Compare two distinct equations","How many distinct roots has ~16x^5-20x^3+5x=0~?",
  b,start(4,0),5,"Here the factor x belongs to the original equation.",
  "The quartic factor has four nonzero roots, obtained from the four nonzero cosines at odd multiples of ~\\pi/10~ up to ~9\\pi/10~.",
  "Keep zero as well, giving five distinct roots.");
ask("Use opposite pairs","Find ~\\cos^2(\\pi/10)+\\cos^2(3\\pi/10)~ using the quartic ~16x^4-20x^2+5=0~.",
  b,start(3,0),"5/4","Form the quadratic in ~u=x^2~.",
  "The two positive cosines give distinct squares. They solve ~16u^2-20u+5=0~.",
  "Their sum is ~20/16=5/4~.");

section("Guard a tangent denominator",undefined,11,[11,12,14,15],
  "Set ~x=\\tan\\theta~ for ~-\\pi/2<\\theta<\\pi/2~. This reaches every real number once. The formula ~\\tan3\\theta=(3x-x^3)/(1-3x^2)~ requires a nonzero denominator. For cotangent take ~0<\\theta<\\pi~ and use the real component divided by the imaginary one.",
  ["Three angles on one interval","Rearrange ~x^3-3x^2-3x+1=0~ to ~3x-x^3=1-3x^2~. If ~x^2=1/3~, the left side is ~8x/3\\ne0~, so division is valid. Solve ~\\tan3\\theta=1~ with ~-3\\pi/2<3\\theta<3\\pi/2~. The roots are the tangents of ~-\\pi/4,\\pi/12,5\\pi/12~."]);
ask("Identify the forbidden square","In the triple-angle tangent formula using ~x=\\tan\\theta~, which value of ~x^2~ makes the denominator zero?",
  c,start(1,0),"1/3","Inspect the real component after dividing by cosine cubed.",
  "The denominator is ~1-3x^2~.",
  "Setting it equal to zero gives ~x^2=1/3~.");
ask("Find all three indices","Solve ~\\tan3\\theta=1~ for ~-\\pi/2<\\theta<\\pi/2~. Write ~\\theta=k\\pi/12~ and list the three integers k in increasing order.",
  c,start(2,0),[-3,1,5],"The period of tangent is ~\\pi~.",
  "The equation gives ~3\\theta=\\pi/4+m\\pi~, so ~k=1+4m~.",
  "Restricting to ~-6<k<6~ yields ~-3,1,5~.","ordered");
ask("Reverse the target","For ~x^3+3x^2-3x-1=0~, solve using ~x=\\tan\\theta~ on its principal open interval. Give the largest root.",
  c,start(3,1),1,"Compare the numerator with the negative of the denominator.",
  "The equation gives ~\\tan3\\theta=-1~, with denominator zeros excluded since ~3x-x^3~ is then nonzero.",
  "The angles are ~-5\\pi/12,-\\pi/12,\\pi/4~. Tangent increases, so the largest root is ~\\tan(\\pi/4)=1~.");
ask("Find a sum without radicals","From the three tangent roots of ~x^3-3x^2-3x+1=0~, deduce ~\\tan(\\pi/12)+\\tan(5\\pi/12)~.",
  c,start(2,1),4,"Identify the negative root separately.",
  "The three roots sum to 3. The third angle ~-\\pi/4~ gives the root ~-1~.",
  "Subtract this root from the sum to get ~3-(-1)=4~.");
ask("Solve with cotangent","Put ~x=\\cot\\theta~ on ~0<\\theta<\\pi~. How many distinct real roots does ~x^3-3x=0~ have, using ~\\cot3\\theta=0~?",
  c,start(1,1),3,"Choose the zeros of cosine in ~0<3\\theta<3\\pi~.",
  "The angles are ~\\pi/6,\\pi/2,5\\pi/6~. Their cotangents are ~\\sqrt3,0,-\\sqrt3~.",
  "All three give ~3x^2-1\\ne0~, so the cotangent denominator introduces no exclusions here.");

section("Use a reciprocal ratio",undefined,10,[16,17,19],
  "When a polynomial has its coefficients in reverse order, consider ~u=1/x~ after checking ~x=0~. A substitution ~x=\\sec\\theta~ or ~x=\\operatorname{cosec}\\theta~ can reach only ~\\lvert x\\rvert\\ge1~ for real angles. Always verify that the complete root set has been recovered.",
  ["A reciprocal quartic","Solve ~x^4-8x^2+8=0~. Zero fails. Divide by ~x^4~ and set ~u=1/x~ to get ~8u^4-8u^2+1=0~. With ~u=\\cos\\theta~, this is ~\\cos4\\theta=0~ on ~[0,\\pi]~. Hence ~x=\\sec(k\\pi/8)~ for ~k=1,3,5,7~. None of these cosines is zero. Four distinct roots settle the quartic."]);
ask("Reverse the polynomial","For ~x^4-8x^2+8=0~, write the polynomial after division by ~x^4~ and substitution ~u=1/x~ as ~Au^4+Bu^2+1~. Give A and B.",
  d,start(1,0),[8,-8],"Reverse the coefficients and keep the signs.",
  "At ~x=0~ the original expression is 8, so division is safe.",
  "The divided expression is ~1-8u^2+8u^4~, giving 8 and ~-8~.","ordered");
ask("Choose the largest secant","For the roots ~\\sec(k\\pi/8)~, ~k=1,3,5,7~, which k gives the largest real number?",
  d,start(2,0),3,"Order the two positive cosines, then take reciprocals.",
  "Only indices 1 and 3 give positive values. Since ~\\cos(3\\pi/8)<\\cos(\\pi/8)~, its positive reciprocal is larger.",
  "Thus the largest root corresponds to index 3.");
ask("Use cosecant instead","For ~x^4-8x^2+8=0~ put ~x=\\operatorname{cosec}\\theta~ on ~[-\\pi/2,\\pi/2]~ with zero excluded. List the two positive values of ~\\theta/\\pi~ in increasing order.",
  d,start(3,1),["1/8","3/8"],"Express ~\\cos4\\theta~ in sine alone.",
  "The reciprocal equation becomes ~8\\sin^4\\theta-8\\sin^2\\theta+1=0~, or ~\\cos4\\theta=0~.",
  "In ~0<\\theta\\le\\pi/2~, the solutions are ~\\pi/8~ and ~3\\pi/8~.","ordered");
ask("Deduce a squared product","Use the polynomial ~x^4-8x^2+8~ to find ~\\sec^2(\\pi/8)\\sec^2(3\\pi/8)~.",
  d,start(4,0),8,"Take ~v=x^2~.",
  "The two distinct squared secants solve ~v^2-8v+8=0~.",
  "Their product is the constant term, 8.");
ask("State the limitation","What range is missed by a real substitution ~x=\\sec\\theta~?",
  d,start(1,1),"~-1<x<1~","The magnitude of cosine cannot exceed one.",
  "Taking the reciprocal of a nonzero cosine gives magnitude at least one.",
  "Every value strictly between ~-1~ and 1 is missed. A separate check may be needed for this interval.",["~x>1~","~-1<x<1~","~x<-1~"]);

section("Deduce an exact value",undefined,12,[21,22,24,26],
  "When a trigonometric equation produces a polynomial in a square, solve the quadratic first. Use an interval and a known comparison value to assign each sign. Keep track of any zero removed when dividing the original identity.",
  ["Two tangent squares","For ~\\theta=\\pi/5,2\\pi/5~, write ~t=\\tan\\theta~. As ~\\tan5\\theta=0~ and its denominator is nonzero, ~5t-10t^3+t^5=0~. Both t values are positive. Divide by t to obtain ~v^2-10v+5=0~, where ~v=t^2~. Thus ~v=5\\pm2\\sqrt5~. The first angle is smaller, so its square uses the minus sign."]);
ask("Find the two symmetric values","Enter the sum and product of ~\\tan^2(\\pi/5)~ and ~\\tan^2(2\\pi/5)~.",
  e,start(1,0),[10,5],"The two squares satisfy ~v^2-10v+5=0~.",
  "Compare with ~(v-a)(v-b)=v^2-(a+b)v+ab~.",
  "This gives ~a+b=10~ and ~ab=5~.","ordered");
ask("Decide which sign belongs","Express ~\\tan^2(2\\pi/5)~ as ~A+B\\sqrt5~ with rational coefficients. Enter A and B.",
  e,start(2,0),[5,2],"This angle is larger than ~\\pi/4~ but smaller than ~\\pi/2~.",
  "The equation ~v^2-10v+5=0~ yields ~v=(10\\pm\\sqrt{80})/2=5\\pm2\\sqrt5~.",
  "Tangent increases on this positive interval. The larger root is ~5+2\\sqrt5~.","ordered");
ask("Convert to cotangents","Find ~\\cot^2(\\pi/5)+\\cot^2(2\\pi/5)~.",
  e,start(1,1),2,"For nonzero a and b, add ~1/a~ and ~1/b~ over a common denominator.",
  "The two tangent squares sum to 10 and multiply to 5.",
  "Their reciprocals sum to ~10/5=2~.");
ask("Rationalise the smaller reciprocal","Express ~\\cot^2(2\\pi/5)~ as ~A+B\\sqrt5~ and enter the rational coefficients.",
  e,start(2,1),[1,"-2/5"],"Invert the larger tangent square.",
  "Start with ~1/(5+2\\sqrt5)~. Multiply numerator and denominator by ~5-2\\sqrt5~.",
  "The denominator becomes 5, giving ~1-(2/5)\\sqrt5~.","ordered");
ask("Return to unsquared ratios","Express ~\\tan(\\pi/5)\\tan(2\\pi/5)~ as ~\\sqrt A~ for positive A. Enter A.",
  e,start(1,0),5,"Both angles are acute.",
  "The product of the squared values is 5.",
  "Both tangents are positive, so the original product is ~\\sqrt5~ and ~A=5~.");
ask("Combine fourth powers","Evaluate ~\\tan^4(\\pi/5)+\\tan^4(2\\pi/5)~.",
  e,start(2,0),90,"Use the sum and product of the two tangent squares.",
  "Let those squares be a and b. Then ~a+b=10~ and ~ab=5~.",
  "Thus ~a^2+b^2=(a+b)^2-2ab=100-10=90~.");
ask("Test a possible pole","If ~v^2-10v+5=0~, reduce the fifth-angle denominator ~1-10v+5v^2~ to ~Av+B~. Enter A and B.",
  e,start(1,1),[40,-24],"Replace the square using the quadratic equation.",
  "Substitute ~v^2=10v-5~ to obtain ~1-10v+50v-25~.",
  "This is ~40v-24~. It vanishes only at ~3/5~, which fails the quadratic, so neither root is a pole.","ordered");

section("Account for every root",undefined,7,[28,29,30],
  "Give the substitution and interval, derive all angles there and check any excluded factors. Finally compare the number of distinct solutions with the degree. Multiple angles can produce repeated values of the original variable if the interval is too long.",
  ["A repeated root","For ~4x^3-3x-1=0~, set ~x=\\cos\\theta~ on ~[0,\\pi]~. Then ~\\cos3\\theta=1~, giving ~\\theta=0,2\\pi/3~ and roots 1 and ~-1/2~. There are only two distinct values. Factoring gives ~(x-1)(2x+1)^2~, which confirms the double root."]);
ask("Exit · Find a repeated value","The equation ~4x^3-3x+1=0~ has two distinct real roots. Enter the simple root followed by the repeated root.",
  a,start(2,1),[-1,"1/2"],"Solve ~\\cos3\\theta=-1~ and check by factoring.",
  "The angles ~\\pi/3,\\pi~ give ~1/2,-1~.",
  "The factorisation is ~(x+1)(2x-1)^2~, so the simple root is ~-1~ and the double root is ~1/2~.","ordered");
ask("Exit · A secant square","Write ~\\sec^2(\\pi/8)=A+B\\sqrt2~. Enter the rational coefficients.",
  d,start(3,1),[4,-2],"Solve ~v^2-8v+8=0~ and choose the smaller root.",
  "The solutions are ~4\\pm2\\sqrt2~. The smaller positive angle gives the smaller secant in the first quadrant.",
  "Thus ~\\sec^2(\\pi/8)=4-2\\sqrt2~, with coefficients 4 and ~-2~.","ordered");
ask("Exit · Use a nonzero factor","Evaluate ~\\tan(\\pi/12)\\tan(5\\pi/12)~ by removing the root ~-1~ from ~x^3-3x^2-3x+1~.",
  c,start(3,0),1,"Divide the cubic by ~x+1~.",
  "The quotient is ~x^2-4x+1~. The two positive tangents are its roots.",
  "Their product is 1.");

export const fp2PolynomialAnglesDeck=assemble(advancedLessons.find(l=>l.id==="fp2PolynomialAngles")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"When does a list of trigonometric values prove that a polynomial has no more roots?",
  objective:"Use multiple-angle identities in reverse, check substitutions and extract exact values from polynomial roots.",
  success:"I can defend the complete root list, exclude a false candidate and assign signs to exact values.",
  codes:"9231 Further Pure Mathematics 2 · Complex numbers · 2.5",
  homework:"List all roots of ~8x^3-6x+1=0~ as cosines. Find the sum of the squares of its three roots. Find ~\\cot^4(\\pi/5)+\\cot^4(2\\pi/5)~.",
  examples,notes:[
    ["Interval","Use a one-to-one interval for the substitution."],
    ["Zero","Test a factor before division and check added roots in the original equation."],
    ["Quotient","Verify the denominator at each candidate."],
    ["Degree","Distinct roots equal in number to the degree prove completeness."],
    ["Exact values","Order positive roots before taking reciprocals or square roots."]
  ]
});
