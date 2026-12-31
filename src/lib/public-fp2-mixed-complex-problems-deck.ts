import {advancedLessons} from "./public-advanced-lessons";
import type {FP2LinkedComplexModel} from "./public-fp2-mixed-complex-problems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2LinkedComplexModel>();
const a="fp2LinkedComplexBranch",b="fp2LinkedComplexTriple",c="fp2LinkedComplexNinth",d="fp2LinkedComplexSeries",e="fp2LinkedComplexBinomial";
const start=(...v:number[])=>[...v,0];

section("Link powers and branches",undefined,10,[1,2,4],
  "A multi-part problem often gives you a useful complex number before asking about another one. Record its modulus and angle. For a power multiply the angle. For an inverse reverse the angle and invert the modulus. When reversing a power retain every possible full turn.",
  ["From induction to a reciprocal","Write ~u=\\cos t+i\\sin t~. At exponent 1 the formula ~u^n=\\cos(nt)+i\\sin(nt)~ holds. If it holds at k, multiplication by u and the addition formulae give the real and imaginary parts ~\\cos((k+1)t),\\sin((k+1)t)~. Induction proves the positive powers. Since ~u^{-1}=\\overline u~, the negative powers follow by replacing t with ~-t~."]);
ask("A1 · Set the scale","In problem A let ~z=\\sqrt3+i~. Give its modulus and its principal argument divided by ~\\pi~, in order.",
  a,start(0,0),[2,"1/6"],"Locate the quadrant before taking an inverse tangent.",
  "The modulus is ~\\sqrt{3+1}=2~. The tangent of the angle is ~1/\\sqrt3~.",
  "Both coordinates are positive, giving ~\\arg z=\\pi/6~.","ordered");
ask("A2 · Use the reciprocal","Using the polar form of ~z=\\sqrt3+i~, give the real and imaginary parts of ~z^{-3}~.",
  a,start(0,1),[0,"-1/8"],"Raise the modulus to the same exponent as z.",
  "The modulus is ~2^{-3}=1/8~ and the angle is ~-3\\pi/6=-\\pi/2~.",
  "Thus ~z^{-3}=-i/8~.","ordered");
ask("A3 · Recover a radius","Given ~w^3=-i/8~, determine the common modulus of every possible w.",
  a,start(1,1),"1/2","Take the modulus of both sides.",
  "We have ~\\lvert w\\rvert^3=1/8~.",
  "The modulus is non-negative, so it is ~1/2~.");
ask("A4 · Account for every branch","Give all principal arguments of the roots of ~w^3=-i/8~, divided by ~\\pi~ and in increasing order.",
  a,start(2,1),["-5/6","-1/6","1/2"],"Add whole turns before dividing the angle by three.",
  "The angles are ~-\\pi/6+2k\\pi/3~ for ~k=0,1,2~. The last angle ~7\\pi/6~ becomes ~-5\\pi/6~.",
  "Sorting the three distinct angles gives ~-5\\pi/6,-\\pi/6,\\pi/2~. The degree rules out any more.","ordered");
ask("A5 · A distance without coordinates","Using the root triangle for ~w^3=-i/8~, find the square of the distance between any two different roots.",
  a,start(1,1),"3/4","Use the common radius and the central angle.",
  "Both radii have length ~1/2~ and the angle between them is ~2\\pi/3~.",
  "The cosine rule gives ~1/4+1/4-2(1/4)(-1/2)=3/4~.");

section("Use a trigonometric identity twice",undefined,10,[6,7,9,10],
  "When a polynomial resembles a multiple-angle identity, derive the substitution before solving. Then use the polynomial to evaluate expressions in the roots without calculating the trigonometric values separately.",
  ["A cubic in the sine","Put ~s=\\sin t,c=\\cos t~. The imaginary part of ~(c+is)^3~ is ~3c^2s-s^3~. Since ~c^2=1-s^2~, we obtain ~\\sin3t=3s-4s^3~. Rearranged, this also gives the integration identity ~\\sin^3 t=(3\\sin t-\\sin3t)/4~."]);
ask("B1 · Recognise the target","For ~8x^3-6x+1=0~, put ~x=\\sin t~. What constant must ~\\sin3t~ equal?",
  b,start(2,0),"1/2","Express the first two terms using the identity.",
  "We obtain ~-2(3\\sin t-4\\sin^3 t)+1=0~.",
  "Therefore ~-2\\sin3t+1=0~, so the target is ~1/2~.");
ask("B2 · Find the negative angle","Solve ~\\sin3t=1/2~ on ~-\\pi/2\\le t\\le\\pi/2~. Give the unique negative solution as a multiple of ~\\pi~.",
  b,start(1,0),"-7/18","Work in the full tripled interval.",
  "The values of ~3t~ between ~-3\\pi/2~ and ~3\\pi/2~ are ~-7\\pi/6,\\pi/6,5\\pi/6~.",
  "Dividing the negative value by three gives ~t=-7\\pi/18~.");
ask("B3 · Prove completeness","The three angles ~-7\\pi/18,\\pi/18,5\\pi/18~ give roots of ~8x^3-6x+1=0~ by taking their sines. What proves the list complete?",
  b,start(3,0),"Sine increases on this interval and the degree is three","Count distinct x values before using the degree.",
  "The angles are different and lie in ~[-\\pi/2,\\pi/2]~, where sine is strictly increasing.",
  "This gives three distinct roots. A non-zero cubic has at most three.",["Every cubic has three distinct real roots","Sine increases on this interval and the degree is three","All three angles are positive"]);
ask("B4 · Sum reciprocals","For the three roots of ~8x^3-6x+1=0~, find the sum of their reciprocals.",
  b,start(2,0),6,"Divide the pairwise product sum by the product.",
  "The pairwise product sum is ~-6/8~ and the product is ~-1/8~. None of the roots is zero.",
  "The quotient is ~(-6/8)/(-1/8)=6~.");
ask("B5 · Reverse the expansion","Use the triple-angle result to evaluate ~\\int_0^{\\pi/3}\\sin^3 t\\,dt~.",
  b,start(3,1),"5/24","Integrate the first and third harmonics separately.",
  "An antiderivative is ~-3\\cos t/4+\\cos(3t)/12~.",
  "Its upper value is ~-11/24~ and lower value ~-16/24~, giving ~5/24~.");

section("Compress a root polygon",undefined,11,[11,12,14,15],
  "For ninth roots of unity, first remove the roots of ~w^3=1~. Pair the remaining roots with their conjugates. Each pair supplies one real number ~u=w+w^{-1}~ and one quadratic ~x^2-ux+1~.",
  ["Which six roots remain?","Factor ~x^9-1=(x^3-1)(x^6+x^3+1)~. If ~x^3=1~ the second factor equals 3, so the sets are disjoint. At index k the ninth root is ~e^{2\\pi i k/9}~. Excluding indices ~0,3,6~ leaves pairs ~(1,8),(2,7),(4,5)~."]);
ask("C1 · Select a partner","For ~w=e^{4\\pi i/9}~, find the index ~0\\le k<9~ satisfying ~\\overline w=e^{2\\pi i k/9}~.",
  c,start(2,0),7,"The original exponent has index 2.",
  "Conjugating changes index 2 to ~-2~.",
  "Adding 9 gives index 7.");
ask("C2 · Derive the reduced equation","Let ~w^6+w^3+1=0~ and ~u=w+w^{-1}~. Find A and B in the equation ~u^3+Au+B=0~ obtained by division by ~w^3~.",
  c,start(2,1),[-3,1],"Expand the cube of the reciprocal sum.",
  "Dividing gives ~w^3+w^{-3}+1=0~ and ~w\\ne0~. We also have ~u^3=w^3+w^{-3}+3u~.",
  "Substitution gives ~u^3-3u+1=0~.","ordered");
ask("C3 · Count negative roots","The roots of ~u^3-3u+1=0~ are ~2\\cos(2k\\pi/9)~ for ~k=1,2,4~. How many are negative?",
  c,start(3,1),1,"Compare the three angles with ~\\pi/2~.",
  "The first two angles are acute and the third is obtuse.",
  "Only ~2\\cos(8\\pi/9)~ is negative.");
ask("C4 · Evaluate a trigonometric product","Use ~u^3-3u+1=0~ to find ~\\cos(2\\pi/9)\\cos(4\\pi/9)\\cos(8\\pi/9)~.",
  c,start(1,1),"-1/8","Account for three factors of two.",
  "The three doubled cosines are distinct roots of the cubic. Their product is the negative of the constant, ~-1~.",
  "Dividing by ~2^3~ gives ~-1/8~.");
ask("C5 · Return to the quadratic factors","Let ~u_1,u_2,u_3~ be the roots of ~u^3-3u+1=0~. Evaluate ~\\prod_{j=1}^3(5-2u_j)~ by using ~x^6+x^3+1~.",
  c,start(2,1),73,"Put ~x=2~ in each factor ~x^2-u_j x+1~.",
  "The factors pair all six primitive ninth roots, giving the product ~x^6+x^3+1~.",
  "At 2 this is ~64+8+1=73~.");

section("Keep one ratio for both sums",undefined,10,[16,17,19],
  "State the initial index and use a finite geometric sum first. Prove convergence before taking the limit. For n terms starting at power zero, the omitted part is the full sum multiplied by ~q^n~.",
  ["A useful fourth power","Let ~q=(1-i)/2~. Then ~q^2=-i/2~, ~q^4=-1/4~ and ~q^8=1/16~. Since ~\\lvert q\\rvert=1/\\sqrt2<1~, ~S_\\infty=1/(1-q)=1-i~. The finite answer is ~S_n=(1-i)(1-q^n)~."]);
ask("D1 · Stop after four terms","With ~q=(1-i)/2~, give the real and imaginary parts of ~1+q+q^2+q^3~.",
  d,start(4,0),["5/4","-5/4"],"Use the factor ~1-q^4~.",
  "We have ~q^4=-1/4~, so ~S_4=(1-i)(1+1/4)~.",
  "Separating gives ~5/4,-5/4~.","ordered");
ask("D2 · Double the count","For ~q=(1-i)/2~, give the real and imaginary parts of ~\\sum_{k=0}^{7}q^k~.",
  d,start(8,0),["15/16","-15/16"],"Square the fourth power.",
  "Here ~q^8=1/16~. Multiply ~1-1/16~ by ~1-i~.",
  "The coordinates of the result are ~15/16,-15/16~.","ordered");
ask("D3 · Measure the remainder","For the same ratio ~q=(1-i)/2~, find the squared modulus of the omitted sum after eight terms from power zero.",
  d,start(8,1),"1/128","The tail starts at power eight.",
  "Since the ratio has modulus below one, ~R_8=q^8/(1-q)=(1-i)/16~.",
  "Its squared modulus is ~2/256=1/128~.");
ask("D4 · Translate to sines","Evaluate ~\\sum_{k=0}^\\infty 2^{-k/2}\\sin(k\\pi/4)~ using ~q=(1-i)/2~.",
  d,start(6,1),1,"The argument of q has the opposite sign.",
  "The required sum is the imaginary part of the series with ratio ~\\overline q~. Its modulus is ~1/\\sqrt2<1~.",
  "The sum is the conjugate of ~1-i~, namely ~1+i~, so the answer is 1.");
ask("D5 · Shift the first index","Find the real and imaginary parts of ~\\sum_{k=3}^\\infty q^k~ for ~q=(1-i)/2~.",
  d,start(3,1),["-1/2",0],"Multiply the limiting sum by ~q^3~.",
  "The ratio is inside the unit circle, with ~q^3=(-1-i)/4~.",
  "Thus ~q^3(1-i)=-1/2~, with imaginary part zero.","ordered");

section("Change the weights without changing the base",undefined,12,[21,22,24,26],
  "In problem E set ~z=e^{i\\pi/3}~ and ~b=1-z~. For ~T_n=\\sum_{k=0}^n(-1)^k\\binom nk z^k~ we have ~T_n=b^n~. With an extra factor k the corresponding sum is ~W_n=-nz b^{n-1}~.",
  ["Derive the second sum","Using ~k\\binom nk=n\\binom{n-1}{k-1}~, remove one power of ~-z~ from each term with ~k\\ge1~. The remaining sum is ~(1-z)^{n-1}~. Hence ~W_n=-nz(1-z)^{n-1}~. Here ~b=e^{-i\\pi/3}~, so ~\\lvert W_n\\rvert=n~."]);
ask("E1 · Simplify first","For ~z=e^{i\\pi/3}~, give the modulus and principal argument divided by ~\\pi~ of ~1-z~.",
  e,start(2,0),[1,"-1/3"],"Subtract the real and imaginary coordinates separately.",
  "We obtain ~1-z=1/2-i\\sqrt3/2~.",
  "This is ~e^{-i\\pi/3}~, with modulus one.","ordered");
ask("E2 · An alternating eighth row","Write ~T_8=(1-e^{i\\pi/3})^8=A+iB\\sqrt3~. Give rational A and B.",
  e,start(8,0),["-1/2","-1/2"],"Reduce the exponent angle by whole turns.",
  "The result is ~e^{-8\\pi i/3}=e^{-2\\pi i/3}~.",
  "Hence ~A=B=-1/2~.","ordered");
ask("E3 · Prepare the preceding power","Let ~z=e^{i\\pi/3}~. Find the real and imaginary parts of ~z(1-z)^7~.",
  e,start(7,0),[1,0],"Use ~1-z=z^{-1}~.",
  "The product is ~z^{-6}~.",
  "Since ~z^6=1~, this equals 1 with zero imaginary part.","ordered");
ask("E4 · Insert the index","For ~z=e^{i\\pi/3}~, give the real and imaginary parts of ~\\sum_{k=1}^8 k(-1)^k\\binom8k z^k~.",
  e,start(8,1),[-8,0],"Use the preceding power and the factor ~-8z~.",
  "The weighted expression is ~-8z(1-z)^7~.",
  "The product ~z(1-z)^7~ equals 1, so the answer is ~-8+0i~.","ordered");
ask("E5 · Delete the final term","With ~z=e^{i\\pi/3}~, find the real part of ~\\sum_{k=1}^7 k(-1)^k\\binom8k z^k~.",
  e,start(8,1),-4,"The complete weighted sum is ~-8~.",
  "The deleted term is ~8z^8~ with real part ~8\\cos(2\\pi/3)=-4~.",
  "The retained real part is ~-8-(-4)=-4~.");
ask("E6 · Use two earlier sums","Write ~\\sum_{k=0}^8(k-2)(-1)^k\\binom8k e^{ik\\pi/3}=A+iB\\sqrt3~. Give rational A and B.",
  e,start(8,1),[-7,1],"Subtract twice the complete unweighted sum from the weighted one.",
  "We have ~W_8=-8~ and ~T_8=(-1-i\\sqrt3)/2~.",
  "Hence ~W_8-2T_8=-7+i\\sqrt3~.","ordered");
ask("E7 · Determine an index","For ~z=e^{i\\pi/3}~, let ~W_n=-nz(1-z)^{n-1}~. What is the least positive n with ~W_n~ negative real?",
  e,start(2,1),2,"The factor after ~-n~ must point along the positive real axis.",
  "This factor is ~e^{i(2-n)\\pi/3}~. It equals 1 when ~2-n~ is divisible by 6.",
  "The least positive solution is ~n=2~.");

section("Reuse a result with care",undefined,7,[28,29,30],
  "Check which features survive a change of sign, exponent or index. A conjugate reflects a sum. Removing an endpoint subtracts that term. A reciprocal conjugates a unit root, while a general reciprocal also changes its modulus.",
  ["Transfer a cubic result","Changing the equation ~8x^3-6x+1=0~ to ~8x^3-6x-1=0~ negates every root. The first reciprocal sum was 6, so the new reciprocal sum is ~-6~. The sum of squares is unchanged. This follows by substituting ~-x~ and multiplying through by ~-1~."]);
ask("Exit · Switch the sign of a power","The three roots of ~w^3=(\\sqrt3+i)^3~ form an equilateral triangle. Give the square of a side length.",
  a,start(2,0),12,"The radius now equals the modulus of the original number.",
  "Each root has modulus 2 and the central angle is ~2\\pi/3~.",
  "The squared distance is ~4+4-8\\cos(2\\pi/3)=12~.");
ask("Exit · A second product","For the roots ~u_j~ of ~u^3-3u+1=0~, evaluate ~\\prod_{j=1}^3(2-u_j)~.",
  c,start(3,1),3,"Evaluate the monic polynomial at 2.",
  "Its factorisation is ~\\prod_{j=1}^3(x-u_j)~.",
  "Substituting 2 gives ~8-6+1=3~.");
ask("Exit · Turn a finite sum into a tail","For ~q=(1-i)/2~, give the real and imaginary parts of ~\\sum_{k=4}^\\infty q^k~.",
  d,start(4,1),["-1/4","1/4"],"Subtract the first four terms from the limit.",
  "The limit is ~1-i~ and the four-term sum is ~5(1-i)/4~.",
  "Their difference is ~-(1-i)/4~, giving ~-1/4,1/4~.","ordered");

export const fp2LinkedComplexDeck=assemble(advancedLessons.find(l=>l.id==="fp2LinkedComplex")!,groups,cards,{model:a,seed:start(0,0)},{
  hook:"Which result from the previous part saves the most work in the next one?",
  objective:"Build connected arguments using complex powers, trigonometric polynomials, root pairs and finite or infinite sums.",
  success:"I can explain why each step follows, justify a complete solution set and reuse a verified result with a changed sign or index.",
  codes:"9231 Further Pure Mathematics 2 · Complex numbers · 2.5",
  homework:"For ~8x^3-6x+1=0~ find the sum of squared roots. Factor ~x^6+x^3+1~ into real quadratics using cosines. Find the first term count for ~q=(1-i)/2~ giving a tail of modulus below ~1/16~ when the first term is 1.",
  examples,notes:[
    ["Powers","Check the radius and retain all turns when extracting roots."],
    ["Angles","Use a one-to-one interval and count the resulting distinct roots."],
    ["Pairs","Divide a reciprocal polynomial by its middle power to reduce the degree."],
    ["Series","Check convergence and the first omitted power."],
    ["Weights","Distinguish a geometric ratio from coefficients that vary with the index."]
  ]
});
