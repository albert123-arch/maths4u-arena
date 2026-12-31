import {advancedLessons} from "./public-advanced-lessons";
import type {FP2FiniteComplexSumsModel} from "./public-fp2-finite-complex-summations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2FiniteComplexSumsModel>();
const a="fp2FiniteComplexSumsShift",b="fp2FiniteComplexSumsPhase",c="fp2FiniteComplexSumsOdd",d="fp2FiniteComplexSumsEqual",e="fp2FiniteComplexSumsWeighted";
const start=(...v:number[])=>[...v,0];

section("Combine the coordinates",undefined,10,[1,2,4],
  "If ~C=\\sum\\cos\\phi_k~ and ~S=\\sum\\sin\\phi_k~ over the same indices, write ~T=C+iS=\\sum e^{i\\phi_k}~. When angles advance by ~\\theta~, each complex term is the previous one times ~z=e^{i\\theta}~. Count terms before using a formula.",
  ["Subtract two shifted sums","For ~T=1+z+\\cdots+z^{n-1}~, multiply by z and subtract. All interior terms cancel to leave ~(1-z)T=1-z^n~. Hence ~T=(1-z^n)/(1-z)~ for ~z\\ne1~. Starting instead at ~z~ and ending at ~z^n~ multiplies T by z, rotating the endpoint when ~\\lvert z\\rvert=1~."]);
ask("Choose the geometric object","Which list always has a common ratio for real ~\\theta~?",
  a,start(3,0),"~1,e^{i\\theta},e^{2i\\theta},e^{3i\\theta}~","Test multiplication by one fixed number.",
  "Each exponential is the preceding one multiplied by ~e^{i\\theta}~.",
  "The real and imaginary parts separately need not have a common ratio. For example take ~\\theta=\\pi/2~.",["~1,\\cos\\theta,\\cos2\\theta,\\cos3\\theta~","~1,e^{i\\theta},e^{2i\\theta},e^{3i\\theta}~","~0,\\sin\\theta,\\sin2\\theta,\\sin3\\theta~"]);
ask("Count an inclusive interval","For ~T=\\sum_{k=4}^{12}z^k~ and ~z\\ne1~, write ~T=z^a(1-z^b)/(1-z)~ using the first power and term count. Enter a and b.",
  a,start(7,1),[4,9],"Count both endpoints.",
  "The first term is ~z^4~. The count is ~12-4+1=9~.",
  "Factoring out ~z^4~ leaves powers 0 through 8, so the numerator ends with ~z^9~ inside the brackets.","ordered");
ask("A four-step walk","Give the real and imaginary parts of ~\\sum_{k=0}^{3}e^{ik\\pi/2}~.",
  a,start(4,0),[0,0],"List four successive quarter turns.",
  "The sum is ~1+i-1-i~.",
  "Both coordinates cancel, leaving zero.","ordered");
ask("Omit the starting point","Let ~z=e^{i\\pi/3}~. Find the real and imaginary parts of ~z+z^2+z^3+z^4+z^5~.",
  a,start(5,1),[-1,0],"Restore the zeroth power.",
  "With 1 included the geometric sum vanishes because ~z^6=1~ and ~z\\ne1~.",
  "Removing 1 leaves ~-1+0i~.","ordered");
ask("Rotate a partial sum","For ~z=i~, give the real and imaginary parts of the sum obtained by advancing both exponents of ~1+z~ by one.",
  a,start(2,0),[-1,1],"Advancing both exponents multiplies the total by z.",
  "The shifted expression is ~z+z^2=i-1~.",
  "Its coordinates are ~(-1,1)~.","ordered");

section("Factor out the middle angle",undefined,10,[6,7,9,10],
  "The identity ~1-e^{it}=-2ie^{it/2}\\sin(t/2)~ follows by extracting the mean exponential. Apply it to numerator and denominator. It separates an exponential direction from a real factor which can be negative.",
  ["Obtain both symbolic sums","Take ~T=\\sum_{k=0}^{n-1}e^{ik\\theta}~ with ~\\theta\\notin2\\pi\\mathbb Z~. The geometric quotient becomes ~e^{i(n-1)\\theta/2}D~, where ~D=\\sin(n\\theta/2)/\\sin(\\theta/2)~. Therefore ~C=D\\cos((n-1)\\theta/2)~ and ~S=D\\sin((n-1)\\theta/2)~. The modulus is ~\\lvert D\\rvert~."]);
ask("A difference of exponentials","Write ~e^{11it}-e^{3it}=2ie^{iat}\\sin(bt)~ with integers a and b. Enter them in order.",
  b,start(4,0),[7,4],"Average the two exponents and halve their difference.",
  "The mean of 11 and 3 is 7, leaving offsets ~4,-4~.",
  "Factoring out ~e^{7it}~ gives ~2ie^{7it}\\sin4t~.","ordered");
ask("A sum instead of a difference","Write ~e^{8it}+e^{-2it}=2e^{iat}\\cos(bt)~ with ~b>0~. Find a and b.",
  b,start(5,0),[3,5],"After extracting the middle phase, the remaining terms are conjugates.",
  "The mean is ~3t~ and the positive displacement is ~5t~.",
  "Hence the sum is ~2e^{3it}\\cos5t~.","ordered");
ask("Locate the phase","For ~\\sum_{k=0}^{8}e^{ik\\theta}~, what is the coefficient of ~\\theta~ in the exponential obtained by factoring out the mean angle?",
  b,start(8,1),4,"Average the endpoint indices.",
  "There are nine terms, with endpoints at indices 0 and 8.",
  "Their mean is 4, so the factor is ~e^{4i\\theta}~.");
ask("A negative scale","For ~n=7,\\theta=\\pi/3~, find the signed factor ~D=\\sin(n\\theta/2)/\\sin(\\theta/2)~ and the modulus of the sum, in order.",
  b,start(7,1),[-1,1],"Determine the quadrant of the numerator angle.",
  "We have ~\\sin(7\\pi/6)=-1/2~ and ~\\sin(\\pi/6)=1/2~.",
  "Thus ~D=-1~ while ~\\lvert D\\rvert=1~.","ordered");
ask("Two coordinates from the phase","For ~T=\\sum_{k=0}^2 e^{ik\\pi/3}~, write ~T=A+iB\\sqrt3~. Give rational A and B.",
  b,start(3,1),[1,1],"Find the signed factor for three terms and then the mean angle.",
  "The factor is ~\\sin(\\pi/2)/\\sin(\\pi/6)=2~ and the phase is ~\\pi/3~.",
  "Expanding ~2e^{i\\pi/3}~ gives ~1+i\\sqrt3~.","ordered");

section("Use the gap between indices",undefined,11,[11,12,14,15],
  "With ~z=e^{i\\theta}~, a progression of indices ~a,a+d,\\ldots,a+(n-1)d~ gives first term ~z^a~ and ratio ~z^d~. Whenever ~z^d\\ne1~, the sum is ~z^a(1-z^{dn})/(1-z^d)~.",
  ["Odd angles","For ~\\sin\\theta\\ne0~, take ~T=\\sum_{k=0}^{n-1}e^{i(2k+1)\\theta}~. It equals ~e^{i\\theta}(1-e^{2in\\theta})/(1-e^{2i\\theta})=e^{in\\theta}\\sin(n\\theta)/\\sin\\theta~. The real part is ~\\sin(2n\\theta)/(2\\sin\\theta)~ and the imaginary part is ~\\sin^2(n\\theta)/\\sin\\theta~."]);
ask("Read the ratio","For the list ~z^2,z^5,z^8,\\ldots,z^{29}~ with ~z\\ne0~, give the exponent in the ratio and the number of terms.",
  c,start(3,0),[3,10],"Work out the number of gaps first.",
  "Each gap in exponents is 3 and there are ~(29-2)/3=9~ gaps.",
  "The ratio is ~z^3~ and ten terms include both endpoints.","ordered");
ask("Odd-index numerator","Write ~z+z^3+\\cdots+z^{17}=z(1-z^a)/(1-z^b)~ for ~z^2\\ne1~. Give a and b from the geometric formula.",
  c,start(5,0),[18,2],"There are nine odd exponents.",
  "The ratio is ~z^2~ and its ninth power is ~z^{18}~.",
  "The two requested exponents are 18 and 2.","ordered");
ask("A square traced from a diagonal","Find the real and imaginary parts of the sum of ~e^{ik\\pi/4}~ for ~k=1,3,5,7~.",
  c,start(4,0),[0,0],"Factor out the first diagonal vector.",
  "The remaining powers are ~1,i,-1,-i~.",
  "Their sum vanishes, so both coordinates are zero.","ordered");
ask("Sum three odd sines","Evaluate ~\\sin(\\pi/6)+\\sin(3\\pi/6)+\\sin(5\\pi/6)~ by the odd-angle formula.",
  c,start(3,0),2,"Use the imaginary part with ~n=3~.",
  "The result is ~\\sin^2(3\\pi/6)/\\sin(\\pi/6)~.",
  "Dividing 1 by ~1/2~ gives 2.");
ask("Shift both endpoints","For ~\\theta\\notin\\pi\\mathbb Z~, write ~\\sum_{k=2}^{8}e^{2ik\\theta}=e^{ia\\theta}\\sin(b\\theta)/\\sin\\theta~ using the mean angle. Enter a and b.",
  c,start(7,1),[10,7],"The endpoint angles are ~4\\theta~ and ~16\\theta~.",
  "Their mean is ~10\\theta~. There are seven terms, with angular step ~2\\theta~.",
  "The half-step is ~\\theta~, giving numerator ~\\sin(7\\theta)~.","ordered");

section("Handle an exceptional ratio",undefined,10,[16,17,19],
  "A zero denominator may hide a perfectly finite sum. Return to the actual ratio q. If ~q=1~, n terms starting at a give ~na~. If ~q=-1~, pairs cancel and the parity of n matters.",
  ["When the angle is not zero","In ~\\sum_{k=0}^{4}e^{i(2k+1)\\theta}~ choose ~\\theta=\\pi~. The usual sine denominator is zero. Here the ratio is ~e^{2\\pi i}=1~ but the first term is ~-1~. All five terms equal ~-1~, so the sum is ~-5~."]);
ask("Alternating along the imaginary axis","Find the imaginary part of ~i\\sum_{k=0}^{6}(-1)^k~.",
  d,start(6,0),1,"Seven terms give three pairs and one survivor.",
  "Three adjacent pairs contribute zero and the last term is ~i~.",
  "Its imaginary part is 1.");
ask("An identical step","Give the real and imaginary parts of ~\\sum_{k=0}^{7}e^{i(\\pi/2+2k\\pi)}~.",
  d,start(8,1),[0,8],"Remove full rotations from each term.",
  "Every exponential equals ~i~.",
  "Eight copies give ~8i~, with coordinates ~0,8~.","ordered");
ask("A hidden ratio of one","For ~0\\le\\theta<2\\pi~, how many angles make the ratio in ~\\sum_{k=0}^{6} e^{i(4k+1)\\theta}~ equal to one?",
  d,start(3,1),4,"Write the ratio using the angular step.",
  "We need ~4\\theta=2m\\pi~ for an integer m.",
  "The values ~0,\\pi/2,\\pi,3\\pi/2~ give four possibilities.");
ask("Pick the valid conclusion","In ~T=\\sum_{k=0}^{n-1}az^k~ with ~a\\ne0~, suppose ~z^n=1~. Which statement is valid for every positive integer n?",
  d,start(5,1),"~T=0~ if ~z\\ne1~, otherwise ~T=na~","Identify the forbidden division.",
  "When ~z\\ne1~, the zero numerator is divided by a non-zero number.",
  "For ~z=1~ every term is a, so the direct sum is ~na~.",["~T=0~ always","~T=na~ always","~T=0~ if ~z\\ne1~, otherwise ~T=na~"]);
ask("Alternating weights and a turn","Evaluate ~\\sum_{k=1}^{9}(-1)^k\\cos(k\\pi)~.",
  d,start(9,1),9,"Treat each sign as another half-turn.",
  "Since ~\\cos(k\\pi)=(-1)^k~, the product is 1 for every index.",
  "The nine equal terms sum to 9.");

section("Make a weighted denominator real",undefined,12,[21,22,24,26],
  "For ~q=re^{i\\theta}~ with real r, use the complex series for matching cosine and sine sums with weights ~r^k~. If ~q\\ne1~, multiply by the conjugate of ~1-q~. The new denominator is ~1-2r\\cos\\theta+r^2~. A finite sum allows ratios of any modulus.",
  ["Split the real and imaginary terms","For ~T=\\sum_{k=0}^{n-1}q^k~, multiply ~1-q^n~ by ~1-\\overline q~. The real numerator becomes ~1-r\\cos\\theta-r^n\\cos(n\\theta)+r^{n+1}\\cos((n-1)\\theta)~. The imaginary numerator is ~r\\sin\\theta-r^n\\sin(n\\theta)+r^{n+1}\\sin((n-1)\\theta)~. Divide each by ~1-2r\\cos\\theta+r^2~."]);
ask("The real denominator","If ~q=\\tfrac12 e^{i\\pi/3}~, find ~(1-q)(1-\\overline q)~.",
  e,start(4,0),"3/4","Substitute the cosine of the angle.",
  "The denominator is ~1-2(1/2)(1/2)+1/4~.",
  "This simplifies to ~3/4~.");
ask("Four shrinking steps","Give the real and imaginary parts of ~1+i/2+(i/2)^2+(i/2)^3~.",
  e,start(4,0),["3/4","3/8"],"Collect even and odd exponents.",
  "The real sum is ~1-1/4~ and the imaginary coefficient is ~1/2-1/8~.",
  "Thus the sum is ~3/4+3i/8~.","ordered");
ask("Reverse the rotation","For ~q=-i/2~, find the real and imaginary parts of ~\\sum_{k=0}^4q^k~.",
  e,start(5,1),["13/16","-3/8"],"The fourth power is positive.",
  "The even powers give ~1-1/4+1/16=13/16~.",
  "The odd powers give ~-i/2+i/8=-3i/8~.","ordered");
ask("An exponent lost in multiplication","In ~(1-q^n)(1-\\overline q)~, write ~q^n\\overline q=r^a e^{ib\\theta}~ for ~q=re^{i\\theta}~, ~r>0~. Give a and b for ~n=8~.",
  e,start(6,0),[9,7],"The modulus multiplies but the conjugate angle changes sign.",
  "The product is ~r^{n+1}e^{i(n-1)\\theta}~.",
  "At ~n=8~ this gives ~a=9,b=7~.","ordered");
ask("A finite growing walk","Evaluate the real and imaginary parts of ~\\sum_{k=0}^4(2i)^k~.",
  e,start(5,0),[13,-6],"A finite series does not require decay.",
  "The even-power sum is ~1-4+16=13~.",
  "The imaginary terms are ~2i-8i=-6i~.","ordered");
ask("A shifted weighted sum","Find the real and imaginary parts of ~\\sum_{k=1}^4(i/2)^k~.",
  e,start(5,0),["-3/16","3/8"],"Remove the zeroth power from the five-term sum.",
  "The real terms are ~-1/4+1/16=-3/16~.",
  "The imaginary terms give ~i/2-i/8=3i/8~.","ordered");
ask("A full number of turns","For ~q=i/2~, find the rational number A satisfying ~\\sum_{k=0}^7q^k=A(1+i/2)~.",
  e,start(8,0),"51/64","The eighth power is real.",
  "Use ~q^8=1/256~ and rationalise the denominator with ~1+i/2~.",
  "The multiplier is ~(1-1/256)/(5/4)=51/64~.");

section("Verify the endpoints",undefined,7,[28,29,30],
  "Identify the first term, ratio and count. Check the case of one term, the exceptional ratio and a simple angle. When a signed factor is negative the direction is reversed, even though the modulus is positive.",
  ["Spot an omitted term","A proposed expression for ~\\sum_{k=1}^n z^k~ is ~(1-z^n)/(1-z)~. At ~n=1,z=i~ it gives 1 instead of ~i~. The missing factor is z. The corrected expression is ~z(1-z^n)/(1-z)~ for ~z\\ne1~, with value n at ~z=1~."]);
ask("An index interval","Find the real and imaginary parts of ~\\sum_{k=3}^{9}i^k~.",
  a,start(7,1),[1,0],"Cancel one group of four consecutive powers.",
  "Powers 3 through 6 sum to zero. The last three are ~-i,1,i~.",
  "These give ~1+0i~, so the coordinates are ~1,0~.","ordered");
ask("A removable exception","Evaluate ~\\sum_{k=0}^{6}\\cos((2k+1)\\pi)~.",
  d,start(7,1),-7,"Look at each odd multiple of ~\\pi~.",
  "The angle advances by ~2\\pi~, so each cosine is ~-1~.",
  "Seven terms give ~-7~.");
ask("Three terms starting late","Give the real and imaginary parts of ~\\sum_{k=2}^4(-i/2)^k~.",
  e,start(3,1),["-3/16","1/8"],"Pay attention to the sign of the cube.",
  "The even terms give ~-1/4+1/16=-3/16~.",
  "The cube contributes ~i/8~, giving the required coordinates.","ordered");

export const fp2FiniteComplexSumsDeck=assemble(advancedLessons.find(l=>l.id==="fp2FiniteComplexSums")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"Why can a fraction for a finite trigonometric sum fail even when every term exists?",
  objective:"Derive paired sine and cosine sums, shift the indices and evaluate weighted or exceptional cases.",
  success:"I can identify the correct ratio, separate the phase and signed scale, and recover exact coordinates.",
  codes:"9231 Further Pure Mathematics 2 · Complex numbers · 2.5",
  homework:"Derive a formula for ~\\sum_{k=1}^n\\sin(k\\theta)~ including the exceptional case. Evaluate ~\\sum_{k=0}^5\\cos((2k+1)\\pi/6)~. Sum the first six powers of ~i/3~ starting at exponent zero.",
  examples,notes:[
    ["First term","Check both endpoints before applying the geometric formula."],
    ["Phase","The mean exponential leaves a real factor that may be negative."],
    ["Stride","For an index gap d use ratio ~e^{id\\theta}~."],
    ["Exception","At ratio one multiply the first term by the term count."],
    ["Weights","Multiply by ~1-\\overline q~ to make the denominator real."]
  ]
});
