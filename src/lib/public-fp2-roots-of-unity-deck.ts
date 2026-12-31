import {advancedLessons} from "./public-advanced-lessons";
import type {FP2UnityRootsModel} from "./public-fp2-roots-of-unity-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2UnityRootsModel>();
const a="fp2UnityRootsPolygon",b="fp2UnityRootsOrbit",c="fp2UnityRootsSum",d="fp2UnityRootsPair",e="fp2UnityRootsTrace";
const start=(...v:number[])=>[...v,0];

section("Place every root once",undefined,10,[1,2,4],
  "If ~z^n=1~ for an integer ~n>1~, then ~\\lvert z\\rvert=1~ and ~n\\arg z~ is a multiple of ~2\\pi~. Write ~\\omega=e^{2\\pi i/n}~. The complete list is ~1,\\omega,\\ldots,\\omega^{n-1}~. Each multiplication by ~\\omega~ moves one vertex anticlockwise.",
  ["Which vertex is below the axis?","For ~n=8~, index 5 gives the angle ~10\\pi/8=5\\pi/4~. Subtract ~2\\pi~ to obtain the principal argument ~-3\\pi/4~. Its coordinates are ~(-1/\\sqrt2,-1/\\sqrt2)~. The conjugate has index ~8-5=3~, with argument ~3\\pi/4~."]);
ask("Count an angular step","Consecutive roots of unity around a regular polygon differ in angle by ~\\pi/9~. How many vertices are there?",
  a,start(2,0),18,"One revolution has angle ~2\\pi~.",
  "Set ~2\\pi/n=\\pi/9~.",
  "Dividing the full angle by the step gives ~n=18~.");
ask("Cross the branch cut","With ~\\omega=e^{2\\pi i/8}~, enter the principal arguments of ~\\omega^6~ and ~\\omega^4~ in that order as multiples of ~\\pi~. Use ~(-\\pi,\\pi]~.",
  a,start(5,1),["-1/2",1],"The negative real axis uses the positive endpoint.",
  "The raw arguments are ~3\\pi/2~ and ~\\pi~.",
  "Subtract one full turn from the first only, giving ~-\\pi/2,\\pi~.","ordered");
ask("Match a conjugate","Let ~w=e^{2\\pi i/17}~. Find the index ~0\\le k<17~ for which ~w^k=\\overline{w^{11}}~.",
  a,start(4,0),6,"The reciprocal is the conjugate on the unit circle.",
  "We need ~w^k=w^{-11}~.",
  "Adding 17 to the exponent gives ~k=6~.");
ask("Real vertices","How many of the roots of ~z^{15}=1~ are real, and how many of the roots of ~z^{16}=1~ are real? Give the counts in order.",
  a,start(7,0),[1,2],"Which real points have modulus one?",
  "Both equations admit 1. Only the even exponent admits ~-1~.",
  "Thus the counts are 1 and 2.","ordered");
ask("Length across two steps","On the unit circle of eighth roots, find the square of the distance from index 1 to index 3.",
  a,start(2,1),2,"Calculate their angular separation.",
  "Two steps make ~\\pi/2~, so the radii form a right angle.",
  "The squared chord is ~1^2+1^2=2~.");

section("Predict a return",undefined,10,[6,7,9,10],
  "Since ~\\omega^n=1~, exponents differing by a multiple of n give the same vertex. The order of a root is its first positive return exponent. A root is primitive if its powers reach all n vertices before returning.",
  ["A shorter orbit","Put ~\\omega=e^{2\\pi i/12}~ and walk by factors of ~\\omega^3~. The indices are ~0,3,6,9,0~. The first return is at step 4. In general ~(\\omega^h)^r=1~ requires n to divide ~hr~, so the order is ~n/\\gcd(n,h)~."]);
ask("Reduce a quotient","Let ~w=e^{2\\pi i/12}~. Write ~w^7/w^{26}=w^k~ with ~0\\le k<12~. Find k.",
  b,start(1,0),5,"Subtract exponents before reducing.",
  "The quotient is ~w^{-19}~.",
  "Adding 24 to the exponent gives ~w^5~.");
ask("Twelve vertices, five jumps","For ~w=e^{2\\pi i/12}~, what is the smallest positive m satisfying ~(w^5)^m=1~?",
  b,start(6,0),12,"Ask when ~5m~ is divisible by 12.",
  "The integers 5 and 12 have no common factor greater than one.",
  "The first possible multiple occurs at ~m=12~.");
ask("A non-primitive root","How many distinct values occur in ~e^{2\\pi i(8r)/20}~ for integers ~0\\le r<20~?",
  b,start(4,1),5,"Count the length of one orbit.",
  "Since ~\\gcd(20,8)=4~, the first return is after ~20/4=5~ steps.",
  "Later cycles repeat those five values.");
ask("Undo a jump","With ~w=e^{2\\pi i/11}~, find ~0\\le k<11~ such that ~(w^4)^k=w^3~.",
  b,start(7,1),9,"Add multiples of 11 to 3 until the result is divisible by 4.",
  "The first such non-negative exponent is ~3+33=36~.",
  "Then ~4k=36~ gives ~k=9~, unique because 4 and 11 are coprime.");
ask("Primitive generators","For ~w=e^{2\\pi i/18}~, how many of ~w^0,w^1,\\ldots,w^{17}~ have order 18?",
  b,start(12,0),6,"Exclude exponents divisible by two or three.",
  "A full orbit requires an exponent coprime to 18.",
  "The possible exponents are ~1,5,7,11,13,17~, giving six.");

section("Sum the vectors",undefined,11,[11,12,14,15],
  "Let ~q=\\omega^m~. For ~S=1+q+\\cdots+q^{n-1}~, cancellation gives ~(1-q)S=1-q^n=0~. Divide only if ~q\\ne1~. If n divides m, every term equals 1 and ~S=n~.",
  ["A repeated triangle","For ~n=6,m=2~ the ratio is ~e^{2\\pi i/3}~. Three steps form a closed triangle, and six steps traverse it twice, giving zero. With ~m=6~ the ratio becomes 1 and all six steps point right, giving 6."]);
ask("Cancellation without a full orbit","For ~w=e^{2\\pi i/15}~, calculate ~\\sum_{k=0}^{14}w^{10k}~.",
  c,start(2,0),0,"Is the ratio equal to one?",
  "The ratio ~w^{10}~ is non-trivial but its fifteenth power is 1.",
  "The numerator vanishes and the denominator does not, so the sum is zero.");
ask("A negative exponent","Let ~w=e^{2\\pi i/9}~. Evaluate ~\\sum_{k=0}^{8}w^{-27k}~.",
  c,start(6,1),9,"Check divisibility before using a fraction.",
  "The step exponent is a multiple of 9, so ~w^{-27}=1~.",
  "There are nine terms equal to 1.");
ask("Two omitted vertices","For ~w=e^{2\\pi i/12}~, sum ~w^k~ over ~0\\le k<12~ except ~k=0,3~. Give the real and imaginary parts.",
  c,start(3,0),[-1,-1],"Start from the sum of all twelve roots.",
  "The full sum is zero. The omitted vertices are ~1~ and ~i~.",
  "Subtracting them gives ~-1-i~.","ordered");
ask("A real projection","Evaluate ~\\sum_{k=1}^{10}\\cos(6\\pi k/11)~.",
  c,start(1,1),-1,"Restore the missing term at zero.",
  "The full complex sum from 0 to 10 has ratio ~e^{6\\pi i/11}\\ne1~ and equals zero.",
  "Its real part loses ~\\cos0=1~ when the first term is removed, leaving ~-1~.");
ask("A sum of squares","Evaluate ~\\sum_{k=0}^{8}\\cos^2(2\\pi k/9)~.",
  c,start(4,0),"9/2","Use the double-angle expression for a square.",
  "The sum becomes ~9/2+\\tfrac12\\sum_{k=0}^{8}\\cos(4\\pi k/9)~.",
  "The remaining sum is the real part of a zero root sum, giving ~9/2~.");

section("Pair roots into real factors",undefined,10,[16,17,19],
  "Non-real roots occur in conjugate pairs. On the unit circle their product is 1, so a pair with arguments ~\\pm\\theta~ supplies ~x^2-2\\cos\\theta\\,x+1~. Take out real roots separately before counting pairs.",
  ["Factor a sixth-degree difference","For ~x^6-1~ remove ~x-1~ and ~x+1~. Pair the remaining roots at ~\\pm\\pi/3~ and ~\\pm2\\pi/3~. Their real factors are ~x^2-x+1~ and ~x^2+x+1~. Their product is ~x^4+x^2+1~, which multiplied by ~x^2-1~ recovers ~x^6-1~."]);
ask("Count the real factors","Factor ~x^{13}-1~ into monic irreducible real factors. How many linear and how many quadratic factors occur, in that order?",
  d,start(1,0),[1,6],"There is only one real thirteenth root of unity.",
  "Remove the single factor ~x-1~.",
  "The twelve non-real roots form six conjugate pairs.","ordered");
ask("A vertical pair","The eighth roots at indices 2 and 6 give a monic quadratic ~x^2+Ax+B~. Find A and B.",
  d,start(2,1),[0,1],"Locate the roots on the imaginary axis.",
  "The roots are ~i~ and ~-i~.",
  "Multiplying ~(x-i)(x+i)~ gives ~x^2+1~.","ordered");
ask("Identify a pair by its sign","Which quadratic has the roots ~e^{3\\pi i/4}~ and ~e^{-3\\pi i/4}~?",
  d,start(3,1),"~x^2+\\sqrt2 x+1~","The roots lie in the left half-plane.",
  "Their sum is ~2\\cos(3\\pi/4)=-\\sqrt2~ and their product is 1.",
  "Subtracting the sum times x gives ~x^2+\\sqrt2 x+1~.",["~x^2-\\sqrt2 x+1~","~x^2+\\sqrt2 x+1~","~x^2+\\sqrt2 x-1~"]);
ask("A pair of quadratics","Multiply the two real quadratic factors belonging to the primitive eighth roots. What is the coefficient of ~x^2~ in the product?",
  d,start(1,1),0,"Their middle coefficients have opposite signs.",
  "The factors are ~x^2\\pm\\sqrt2 x+1~.",
  "Their product is ~(x^2+1)^2-2x^2=x^4+1~, so the coefficient is zero.");
ask("A value at one","Compute ~\\prod_{k=1}^{3}(2-2\\cos(2\\pi k/7))~.",
  d,start(3,0),7,"Evaluate the polynomial with the six non-trivial seventh roots at 1.",
  "Pairing gives the three quadratic factors of ~1+x+\\cdots+x^6~. Each at ~x=1~ yields the indicated expression.",
  "The polynomial at 1 is the sum of seven ones.");

section("Extract an exact cosine",undefined,12,[21,22,24,26],
  "For a unit root w, set ~u=w+w^{-1}~. Then ~w^2+w^{-2}=u^2-2~. Dividing a symmetric polynomial by its middle power can reduce the degree. Decide which real root to use by locating w first.",
  ["Two values from four roots","For ~w=e^{2\\pi i/5}~, divide ~w^4+w^3+w^2+w+1=0~ by ~w^2~. Then ~u^2+u-1=0~. Since ~2\\pi/5~ is in the first quadrant, ~u=(-1+\\sqrt5)/2~. Thus ~\\cos(2\\pi/5)=(\\sqrt5-1)/4~. The other value of u belongs to the pair in the left half-plane."]);
ask("Recover the partner","Write ~\\cos(4\\pi/5)=(a+b\\sqrt5)/4~ for integers a and b. Enter a and b.",
  e,start(1,0),[-1,-1],"Decide which root of the quadratic is negative.",
  "Twice the cosine solves ~u^2+u-1=0~. The vertex lies to the left of the imaginary axis.",
  "Hence ~2\\cos(4\\pi/5)=(-1-\\sqrt5)/2~. Divide by two.","ordered");
ask("Use the product","Without decimal approximations, find ~\\cos(2\\pi/5)\\cos(4\\pi/5)~.",
  e,start(2,0),"-1/4","The two doubled values solve one monic equation.",
  "Their product is the constant ~-1~ in ~u^2+u-1~.",
  "Removing the two factors of 2 gives ~-1/4~.");
ask("Change the polygon","For ~z=e^{\\pi i/5}~, put ~v=z+z^{-1}~. Given that ~z^5=-1~, find A and B in the monic quadratic ~v^2+Av+B=0~ with integer coefficients.",
  e,start(1,1),[-1,-1],"Remove the real root from ~z^5+1~.",
  "Since ~z\\ne-1~, divide by ~z+1~ to get ~z^4-z^3+z^2-z+1=0~.",
  "Divide by ~z^2~ to get ~(v^2-2)-v+1=0~, or ~v^2-v-1=0~.","ordered");
ask("Two squared cosines","Find ~\\cos^2(\\pi/5)+\\cos^2(3\\pi/5)~.",
  e,start(3,1),"3/4","The two doubled cosines solve ~v^2-v-1=0~.",
  "The sum of the two roots is 1 and their product is ~-1~.",
  "The sum of their squares is ~1^2-2(-1)=3~. Divide by 4 to undo doubling.");
ask("Prepare for seventh roots","Put ~u=w+w^{-1}~ with ~w\\ne0~. Find A so that ~w^3+w^{-3}=u^3+Au~ identically.",
  e,start(4,0),-3,"Expand the cube and identify the mixed terms.",
  "The two mixed terms are ~3w+3w^{-1}=3u~.",
  "Subtracting them gives ~u^3-3u~, so ~A=-3~.");
ask("Build a cubic","For ~w=e^{2\\pi i/7}~, divide the seven-term zero sum by ~w^3~. Find A, B and C in the resulting equation ~u^3+Au^2+Bu+C=0~, where ~u=w+w^{-1}~.",
  d,start(2,0),[1,-2,-1],"Pair the powers of magnitudes three, two and one.",
  "The symmetric sum becomes ~(u^3-3u)+(u^2-2)+u+1=0~.",
  "Collecting powers gives ~u^3+u^2-2u-1=0~.","ordered");
ask("The product of three cosines","Evaluate ~\\cos(2\\pi/7)\\cos(4\\pi/7)\\cos(6\\pi/7)~ using the cubic ~u^3+u^2-2u-1=0~.",
  d,start(3,0),"1/8","Each of the three conjugate pairs supplies a different real root.",
  "Their doubled cosines are distinct by monotonicity on ~[0,\\pi]~ and all solve the cubic. Their product is ~-(-1)=1~.",
  "Divide by ~2^3~ for the required product.");

section("Test the assumptions",undefined,7,[28,29,30],
  "Check whether a root generates the entire polygon. Before dividing out a linear factor, account for its root. Translate back from a sum of reciprocal powers with the correct scale.",
  ["Remove a known vertex","For ~w=e^{2\\pi i/9}~, the list ~w^{3k}~ for ~0\\le k<9~ repeats three vertices three times. The total is zero, but deleting all terms equal to 1 removes three ones. The remaining sum is ~-3~."]);
ask("First return of a combined step","Let ~w=e^{2\\pi i/30}~. Find the order of ~w^{11}\\overline{w^{17}}~.",
  b,start(8,0),5,"Reflection reverses the second exponent.",
  "The step is ~w^{-6}~.",
  "Since ~\\gcd(30,6)=6~, its order is ~30/6=5~.");
ask("Delete each return","For ~w=e^{2\\pi i/20}~, sum ~w^{8k}~ over ~0\\le k<20~ after removing every term equal to 1.",
  c,start(5,1),-4,"The full sum vanishes. Count the deleted terms.",
  "The order is ~20/\\gcd(20,8)=5~, so indices ~0,5,10,15~ give 1.",
  "Removing these four ones from zero leaves ~-4~.");
ask("An exact difference","Let ~a=\\cos(2\\pi/5)~ and ~b=\\cos(4\\pi/5)~. Find ~(a-b)^2~.",
  e,start(2,0),"5/4","Use the sum and product before squaring.",
  "As ~2a,2b~ solve ~u^2+u-1=0~, we have ~a+b=-1/2~ and ~ab=-1/4~.",
  "Then ~(a-b)^2=(a+b)^2-4ab=1/4+1=5/4~.");

export const fp2UnityRootsDeck=assemble(advancedLessons.find(l=>l.id==="fp2UnityRoots")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"When does a walk around roots of unity close before it reaches every vertex?",
  objective:"Use rotations, cancellation and conjugate pairs to obtain real factors and exact trigonometric values.",
  success:"I can justify a return exponent, handle a ratio of one and select the right exact cosine from a polynomial.",
  codes:"9231 Further Pure Mathematics 2 · Complex numbers · 2.5",
  homework:"Find the order of ~e^{14\\pi i/35}~. Factor ~x^8-1~ over the reals. Evaluate the sum of the squares of ~\\cos(2\\pi/7),\\cos(4\\pi/7),\\cos(6\\pi/7)~.",
  examples,notes:[
    ["Vertices","Use ~e^{2\\pi i k/n}~ for ~0\\le k<n~ and do not repeat the first vertex."],
    ["Return","A jump of h indices has order ~n/\\gcd(n,h)~."],
    ["Sum","Test whether the ratio is 1 before cancelling."],
    ["Factors","A conjugate pair of unit roots gives ~x^2-2x\\cos\\theta+1~."],
    ["Exact values","The substitution ~u=w+w^{-1}~ gives twice the real part for a unit root."]
  ]
});
