import {advancedLessons} from "./public-advanced-lessons";
import type {FP2MultipleAnglesModel} from "./public-fp2-multiple-angle-identities-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2MultipleAnglesModel>();
const a="fp2MultipleAnglesExpand",b="fp2MultipleAnglesCosine",c="fp2MultipleAnglesSine",d="fp2MultipleAnglesReflect",e="fp2MultipleAnglesRatio";
const start=(...v:number[])=>[...v,0];

section("Separate the two components",undefined,10,[1,2,4],
  "Write ~c=\\cos\\theta~, ~s=\\sin\\theta~ and ~z=c+is~. By de Moivre, ~z^n=\\cos(n\\theta)+i\\sin(n\\theta)~. The binomial term containing ~s^k~ is ~\\binom nk c^{n-k}i^ks^k~. Even k give real terms. For odd k, remove the factor i to read the imaginary coefficient. Follow the cycle ~1,i,-1,-i~ to determine the signs.",
  ["Expand a cube","Expand ~z^3=c^3+3ic^2s-3cs^2-is^3~. Comparing with de Moivre gives ~\\cos3\\theta=c^3-3cs^2~ and ~\\sin3\\theta=3c^2s-s^3~. At ~\\theta=\\pi/6~ the cube is i. Check that the real terms cancel and the imaginary coefficients add to one."]);
ask("Track a power of i","What real number multiplies i when ~i^7~ is simplified?",
  a,start(3,0),-1,"Use the fourth power first.",
  "Write ~i^7=i^4i^3=1(-i)~.",
  "The coefficient of i is ~-1~.");
ask("Extract the second-order term","In the real part of ~(\\cos\\theta+i\\sin\\theta)^5~, find the coefficient of ~\\cos^3\\theta\\sin^2\\theta~ before simplifying any trigonometric powers.",
  a,start(5,0),-10,"Count the choices of the two sine factors, then include ~i^2~.",
  "The binomial coefficient is ~\\binom52=10~.",
  "Multiplication by ~i^2=-1~ gives coefficient ~-10~.");
ask("Recover an imaginary coefficient","In the imaginary part of ~(c+is)^6~, what is the coefficient of ~c^3s^3~?",
  a,start(6,1),-20,"The imaginary part is a real number.",
  "The term is ~\\binom63c^3i^3s^3=-20ic^3s^3~.",
  "Reading the coefficient of i gives ~-20c^3s^3~, so the answer is ~-20~.");
ask("Count the real terms","How many terms contribute to the real part of ~(c+is)^7~ before using ~c^2+s^2=1~?",
  a,start(7,0),4,"Include the term with no sine factor.",
  "Real terms correspond to even powers of i.",
  "The indices are ~0,2,4,6~, giving four terms.");
ask("Check an entire expansion","At ~\\theta=\\pi/4~, enter the real and imaginary parts of ~(\\cos\\theta+i\\sin\\theta)^8~.",
  a,start(8,1),[1,0],"Determine the final angle.",
  "De Moivre gives ~\\cos(2\\pi)+i\\sin(2\\pi)~.",
  "The components are 1 and 0, a check on the two binomial sums.","ordered");

section("Express cosine using cosine",undefined,10,[6,7,9,10],
  "To eliminate sine from the real part of ~z^n~, replace each ~s^{2k}~ by ~(1-c^2)^k~. Keep the signs when collecting powers. For odd n the resulting polynomial is odd, so ~c=0~ must give zero.",
  ["Derive the fifth multiple","The real terms of ~z^5~ give ~c^5-10c^3s^2+5cs^4~. Replace ~s^2~ by ~1-c^2~ to obtain ~c^5-10c^3(1-c^2)+5c(1-c^2)^2~. Collecting gives ~\\cos5\\theta=16c^5-20c^3+5c~. At ~c=1~ the coefficients sum to one."]);
ask("Recover the cubic","Write ~\\cos3\\theta=A\\cos^3\\theta+B\\cos\\theta~. Give A and B.",
  b,start(2,0),[4,-3],"Use the real terms of the cube.",
  "Substitute ~s^2=1-c^2~ into ~c^3-3cs^2~.",
  "The expression becomes ~c^3-3c+3c^3=4c^3-3c~.","ordered");
ask("Trace a middle coefficient","In the simplification of ~c^5-10c^3(1-c^2)+5c(1-c^2)^2~, what is the final coefficient of ~c^3~?",
  b,start(3,1),-20,"Collect contributions from both brackets.",
  "The middle term contributes ~-10c^3~ and the last contributes ~5c(-2c^2)=-10c^3~.",
  "The terms combine to ~-20c^3~.");
ask("Use exact input data","If ~\\cos\\theta=2/3~, find ~\\cos3\\theta~.",
  b,start(4,0),"-22/27","Use a polynomial to avoid choosing the sign of sine.",
  "Substitute into ~4c^3-3c~ to get ~32/27-2~.",
  "Subtract ~54/27~ to obtain ~-22/27~.");
ask("Rebuild a fourth multiple","Set ~c=\\cos\\theta~. Express ~\\cos4\\theta~ as ~Ac^4+Bc^2+C~ and enter A, B and C.",
  b,start(5,1),[8,-8,1],"Expand the real part or apply the double-angle formula twice.",
  "The real terms are ~c^4-6c^2s^2+s^4~. Substituting gives ~c^4-6c^2(1-c^2)+(1-c^2)^2~.",
  "Collect terms to obtain ~8c^4-8c^2+1~.","ordered");
ask("Derive a leading coefficient","In the polynomial for ~\\cos7\\theta~ in ~c=\\cos\\theta~, find the coefficient of ~c^7~.",
  b,start(7,0),64,"Keep only the highest power contributed by each even-index term.",
  "The real part is ~c^7-21c^5s^2+35c^3s^4-7cs^6~. Each factor ~s^2=1-c^2~ contributes ~-c^2~ to the highest degree.",
  "The coefficient is ~1+21+35+7=64~.");

section("Express an odd sine multiple",undefined,11,[11,12,14,15],
  "For odd n every term of the imaginary part contains an even power of cosine. Replace ~c^2~ by ~1-s^2~ to get a polynomial in s. The sign of the highest term depends on n. Check at ~s=1~ by taking ~\\theta=\\pi/2~.",
  ["A fifth-degree identity","The imaginary terms of ~z^5~ give ~5c^4s-10c^2s^3+s^5~. Substitute to get ~5s(1-s^2)^2-10s^3(1-s^2)+s^5~. Hence ~\\sin5\\theta=5s-20s^3+16s^5~. At ~s=1~ this is 1, agreeing with ~\\sin(5\\pi/2)~."]);
ask("Express the triple sine","Write ~\\sin3\\theta=A\\sin\\theta+B\\sin^3\\theta~. Enter A and B.",
  c,start(2,0),[3,-4],"Replace ~c^2~ in the imaginary part of the cube.",
  "The imaginary coefficient is ~3c^2s-s^3~.",
  "Simplifying ~3(1-s^2)s-s^3~ gives ~3s-4s^3~.","ordered");
ask("Keep the sign of the input","Given ~\\sin\\theta=-1/3~, find ~\\sin3\\theta~ exactly.",
  c,start(-2,0),"-23/27","Cube the negative input before subtracting.",
  "Use ~3s-4s^3=-1+4/27~.",
  "The result is ~-23/27~.");
ask("Find a fifth sine value","If ~\\sin\\theta=1/2~, find ~\\sin5\\theta~ without finding the angle.",
  c,start(4,1),"1/2","Use the fifth-degree polynomial in sine.",
  "Substitution gives ~5/2-20/8+16/32~.",
  "The first two terms cancel, leaving ~1/2~.");
ask("Predict the sign for seven","In the polynomial for ~\\sin7\\theta~ in ~s=\\sin\\theta~, find the coefficient of ~s^7~.",
  c,start(5,1),-64,"List the odd-index terms with alternating signs.",
  "The expression is ~7c^6s-35c^4s^3+21c^2s^5-s^7~. Substitute ~c^2=1-s^2~.",
  "The leading contributions are ~-7,-35,-21,-1~, which sum to ~-64~.");
ask("Check a proposed sign","A learner proposes ~\\sin3\\theta=3s+4s^3~, where ~s=\\sin\\theta~. At ~\\theta=\\pi/2~, by how much does the proposal exceed the true value?",
  c,start(3,0),8,"Evaluate each side separately.",
  "The proposal gives ~3+4=7~. The correct value is ~\\sin(3\\pi/2)=-1~.",
  "The excess is ~7-(-1)=8~.");

section("Retain a necessary factor",undefined,10,[16,17,19],
  "For even n the imaginary part contains odd powers of both s and c. Leave one of each outside the polynomial. Choosing ~c=\\sqrt{1-s^2}~ would impose ~c\\ge0~. Reflecting an angle from ~\\theta~ to ~\\pi-\\theta~ preserves sine but reverses cosine.",
  ["Why the sign matters","From the imaginary part of ~z^4~, obtain ~\\sin4\\theta=4c^3s-4cs^3=4cs(1-2s^2)~. At ~\\theta=\\pi/6~ this gives ~\\sqrt3/2~. At ~5\\pi/6~ the same sine input gives ~-\\sqrt3/2~. The model reflects the input while keeping its height."]);
ask("Factor the fourth multiple","In ~\\sin4\\theta=sc(A+Bs^2)~, where s and c are the sine and cosine of ~\\theta~, find A and B.",
  d,start(2,0),[4,-8],"Start with ~4cs(c^2-s^2)~.",
  "Replacing ~c^2~ by ~1-s^2~ gives ~4cs(1-2s^2)~.",
  "Reading the bracket after removing sc gives ~A=4~ and ~B=-8~.","ordered");
ask("Compare reflected inputs","If ~\\sin4\\theta~ is nonzero, find ~\\sin(4(\\pi-\\theta))/\\sin4\\theta~.",
  d,start(2,1),-1,"Use the period of sine and its odd symmetry.",
  "The numerator is ~\\sin(4\\pi-4\\theta)=\\sin(-4\\theta)~.",
  "This equals ~-\\sin4\\theta~, so division gives ~-1~.");
ask("Avoid division by zero","For which angle is it invalid to cancel ~\\sin\\theta\\cos\\theta~ from both sides of a numerical equality?",
  d,start(3,0),"~\\pi/2~","Test both factors.",
  "At ~\\pi/2~ the cosine is zero, while both factors are nonzero for the other angles.",
  "Dividing by the product at ~\\pi/2~ would divide by zero.",["~\\pi/3~","~\\pi/2~","~\\pi/4~"]);
ask("Build the sixth multiple","Write ~\\sin6\\theta=sc(A+Bs^2+Cs^4)~. Enter A, B and C.",
  d,start(4,1),[6,-32,32],"The odd binomial coefficients are 6, 20 and 6.",
  "Take ~6c^5s-20c^3s^3+6cs^5~. Removing sc leaves ~6(1-s^2)^2-20(1-s^2)s^2+6s^4~.",
  "Expanding gives ~6-32s^2+32s^4~ inside the bracket.","ordered");
ask("Use a quadrant restriction","For ~\\sin\\theta=3/5~ in quadrant two, evaluate ~\\sin4\\theta~.",
  d,start(1,1),"-336/625","The cosine is negative.",
  "Use ~c=-4/5~ in ~4sc(1-2s^2)~. The factors are ~-48/25~ and ~7/25~.",
  "Multiplication gives ~-336/625~.");

section("Form and check a ratio",undefined,12,[21,22,24,26],
  "Divide the imaginary part by the real part to obtain tangent when the real part is nonzero. If ~\\cos\\theta\\ne0~, divide both expressions by ~\\cos^n\\theta~ to use ~t=\\tan\\theta~. For cotangent, invert the ratio where permitted and divide through by ~\\sin^n\\theta~. Check that the input ratio and the multiple-angle ratio both exist.",
  ["A rational triple angle","From the cube, ~\\tan3\\theta=(3c^2s-s^3)/(c^3-3cs^2)~. Divide by ~c^3~ to get ~(3t-t^3)/(1-3t^2)~ for ~c\\ne0~ and ~1-3t^2\\ne0~. At ~t=1/2~, this gives ~(11/8)/(1/4)=11/2~. Try an input of ~\\pi/6~ to see the denominator vanish."]);
ask("Reconstruct the denominator","For ~t=\\tan\\theta~, write ~\\tan3\\theta=(3t-t^3)/(1+At^2)~ where both sides exist. Find A.",
  e,start(1,0),-3,"Divide the real part of the cube by ~c^3~.",
  "The real part is ~c^3-3cs^2~. After division this becomes ~1-3(s/c)^2~.",
  "The coefficient of ~t^2~ is ~-3~.");
ask("Find a missing angle","Find the first positive ~\\theta~ for which ~\\tan\\theta~ exists but ~\\tan3\\theta~ does not. Give the answer divided by ~\\pi~.",
  e,start(2,0),"1/6","Locate the first zero of ~\\cos3\\theta~.",
  "Solve ~3\\theta=\\pi/2~ to obtain ~\\theta=\\pi/6~.",
  "The input tangent exists there. The output has zero denominator, giving the required multiplier ~1/6~.");
ask("Use cotangent directly","For ~u=\\cot\\theta~, which expression equals ~\\cot3\\theta~ on the common domain?",
  e,start(3,1),"~(u^3-3u)/(3u^2-1)~","Cotangent is real part divided by imaginary part.",
  "Start with ~(c^3-3cs^2)/(3c^2s-s^3)~. Divide numerator and denominator by ~s^3~.",
  "The result is ~(u^3-3u)/(3u^2-1)~ for ~s\\ne0~ and ~3u^2\\ne1~.",["~(3u-u^3)/(1-3u^2)~","~(u^3+3u)/(3u^2+1)~","~(u^3-3u)/(3u^2-1)~"]);
ask("Evaluate a cotangent","Given ~\\cot\\theta=2~, find ~\\cot3\\theta~.",
  e,start(4,1),"2/11","Use the quotient in powers of cotangent.",
  "The numerator is ~2^3-3(2)=2~. The denominator is ~3(2^2)-1=11~.",
  "This gives ~2/11~, with a nonzero denominator.");
ask("Expand the fifth tangent","Let ~t=\\tan\\theta~ and write ~\\tan5\\theta=(5t+At^3+t^5)/(1+Bt^2+Ct^4)~. Give A, B and C.",
  e,start(5,0),[-10,-10,5],"Take the imaginary and real parts before replacing any squares.",
  "The imaginary terms are ~5c^4s-10c^2s^3+s^5~. The real terms are ~c^5-10c^3s^2+5cs^4~.",
  "Divide by ~c^5~ for nonzero c. This gives coefficients ~-10,-10,5~ wherever the denominator is nonzero.","ordered");
ask("Test a rational input","Suppose ~\\tan\\theta=2~. Evaluate ~\\tan5\\theta~.",
  e,start(7,0),"-38/41","Preserve the signs of the cubic and quadratic terms.",
  "The numerator ~5t-10t^3+t^5~ gives ~10-80+32=-38~.",
  "The denominator ~1-10t^2+5t^4~ gives ~1-40+80=41~, so the result is ~-38/41~.");
ask("Check an excluded input","At ~\\theta=\\pi/2~, the expression in powers of ~\\tan\\theta~ cannot be used for ~\\tan4\\theta~. What is ~\\tan4\\theta~ itself?",
  e,start(9,0),0,"Evaluate the multiple angle directly.",
  "Although the input tangent has no value, ~4\\theta=2\\pi~.",
  "Therefore ~\\tan4\\theta=\\sin(2\\pi)/\\cos(2\\pi)=0~.");

section("Verify an identity",undefined,7,[28,29,30],
  "Choose a component, track the cycle of i and state the domain of any quotient. For a polynomial, use a special angle to detect a wrong sign. For a proposed identity, checking a single angle can refute it but cannot establish it.",
  ["A consistency check","Put ~\\theta=\\pi/3~ in ~16c^5-20c^3+5c~. With ~c=1/2~ the value is ~1/2-5/2+5/2=1/2~. This matches ~\\cos(5\\pi/3)~. The proof comes from comparing components of the expansion for arbitrary ~\\theta~."]);
ask("Exit · A real term","In the real part of ~(c+is)^8~, find the coefficient of ~c^2s^6~ before any trigonometric simplification.",
  a,start(8,0),-28,"Combine the binomial coefficient and the sign of ~i^6~.",
  "The coefficient is ~\\binom86 i^6=28(-1)~.",
  "This real term is ~-28c^2s^6~, giving ~-28~.");
ask("Exit · A fifth multiple","Given ~\\sin\\theta=1/3~, find ~\\sin5\\theta~.",
  c,start(2,1),"241/243","Use an odd polynomial in sine.",
  "Substitute into ~5s-20s^3+16s^5~ to get ~5/3-20/27+16/243~.",
  "A common denominator gives ~(405-180+16)/243=241/243~.");
ask("Exit · State the ratio","Given ~\\tan\\theta=1/3~, find ~\\tan3\\theta~.",
  e,start(4,0),"13/9","Check that the real component after scaling is nonzero.",
  "The numerator is ~1-1/27=26/27~. The denominator is ~1-3/9=2/3~.",
  "Dividing gives ~\\frac{26}{27}\\cdot\\frac32=13/9~.");

export const fp2MultipleAnglesDeck=assemble(advancedLessons.find(l=>l.id==="fp2MultipleAngles")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"Why do the coefficients of a complex power encode two angle identities at once?",
  objective:"Derive multiple-angle formulae from de Moivre's theorem, then use them with correct signs and domains.",
  success:"I can compare components, keep essential factors and explain when a ratio is valid.",
  codes:"9231 Further Pure Mathematics 2 · Complex numbers · 2.5",
  homework:"Express ~\\cos6\\theta~ as a polynomial in ~\\cos\\theta~. Find ~\\sin3\\theta~ when ~\\sin\\theta=2/5~. Evaluate ~\\tan3\\theta~ for ~\\tan\\theta=-2~.",
  examples,notes:[
    ["Components","Even powers of i are real. Odd powers supply the imaginary coefficient."],
    ["Elimination","Use ~\\cos^2\\theta+\\sin^2\\theta=1~ without forcing a sign."],
    ["Reflection","An even sine multiple changes sign under ~\\theta\\mapsto\\pi-\\theta~."],
    ["Tangent","Divide the imaginary part by the real part when the latter is nonzero."],
    ["Domain","Check the original angle and its multiple before simplifying a quotient."]
  ]
});
