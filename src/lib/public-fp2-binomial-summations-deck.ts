import {advancedLessons} from "./public-advanced-lessons";
import type {FP2BinomialSumsModel} from "./public-fp2-binomial-summations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2BinomialSumsModel>();
const a="fp2BinomialSumsComplete",b="fp2BinomialSumsPhase",c="fp2BinomialSumsSign",d="fp2BinomialSumsParity",e="fp2BinomialSumsWeight";
const start=(...v:number[])=>[...v,0];

section("Recognise a binomial sum",undefined,10,[1,2,4],
  "Write ~z=e^{i\\theta}~. A sine sum and a cosine sum with matching coefficients ~\\binom nk~ are the coordinates of ~\\sum_{k=0}^n\\binom nk z^k=(1+z)^n~. The coefficient changes from term to term. Inspect the endpoints before using the whole expansion.",
  ["Restore the constant first","To sum ~\\sum_{k=1}^4\\binom4k i^k~, insert the missing term 1. The complete sum is ~(1+i)^4=(2i)^2=-4~. Subtract 1 to get ~-5~. Removing the constant shifts the endpoint horizontally by one unit."]);
ask("Pick the correct expansion","Which expression equals ~\\sum_{k=0}^7\\binom7k e^{ik\\theta}~ for every real ~\\theta~?",
  a,start(4,0),"~(1+e^{i\\theta})^7~","Treat ~e^{i\\theta}~ as one variable.",
  "The kth term has power k and coefficient ~\\binom7k~.",
  "This is the complete expansion of the seventh power of the sum.",["~1+e^{7i\\theta}~","~7(1+e^{i\\theta})~","~(1+e^{i\\theta})^7~"]);
ask("A fifth power","Give the real and imaginary parts of ~\\sum_{k=0}^5\\binom5k i^k~.",
  a,start(5,0),[-4,-4],"Use ~(1+i)^2=2i~.",
  "The sum is ~(1+i)^5=-4(1+i)~.",
  "Its real and imaginary parts are both ~-4~.","ordered");
ask("Remove the first vector","Find the real and imaginary parts of ~\\sum_{k=1}^6\\binom6k i^k~.",
  a,start(6,1),[-1,-8],"Identify the missing term of the binomial.",
  "The complete sum is ~(1+i)^6=(2i)^3=-8i~.",
  "Subtracting 1 leaves ~-1-8i~.","ordered");
ask("Both endpoints missing","Evaluate ~\\sum_{k=1}^7\\binom8k\\cos(k\\pi/2)~.",
  a,start(4,1),14,"Restore indices 0 and 8, then take the real part.",
  "The complete complex sum is ~(1+i)^8=16~.",
  "Both omitted terms are 1. Their removal leaves 14.");
ask("Weights inside the power","Give the real and imaginary parts of ~\\sum_{k=0}^3\\binom3k 2^k i^k~.",
  a,start(3,0),[-11,-2],"Combine ~2^k i^k~ into one power.",
  "The sum is ~(1+2i)^3=(-3+4i)(1+2i)~.",
  "Expanding gives ~-11-2i~.","ordered");

section("Use a signed half-angle",undefined,10,[6,7,9,10],
  "Factor out ~e^{i\\theta/2}~ to get ~1+e^{i\\theta}=2\\cos(\\theta/2)e^{i\\theta/2}~. Raising to n gives the paired sums ~C=(2\\cos(\\theta/2))^n\\cos(n\\theta/2)~ and ~S=(2\\cos(\\theta/2))^n\\sin(n\\theta/2)~. The real scale can be negative.",
  ["The sign changes an odd power","For ~\\theta=4\\pi/3~, the factor ~2\\cos(\\theta/2)~ is ~-1~. Hence ~(1+e^{4\\pi i/3})^3=(-1)^3e^{2\\pi i}=-1~. Using the magnitude without adjusting the phase would give the wrong sign."]);
ask("The scale before taking powers","At ~\\theta=4\\pi/3~ find the signed multiplier ~2\\cos(\\theta/2)~ and the modulus of ~1+e^{i\\theta}~, in order.",
  b,start(8,0),[-1,1],"Locate the half-angle in its quadrant.",
  "The half-angle is ~2\\pi/3~, whose cosine is ~-1/2~.",
  "The scale is ~-1~ and the modulus is its absolute value, 1.","ordered");
ask("A fourth-power direction","Let ~\\theta=\\pi/3~. Write ~\\sum_{k=0}^4\\binom4k e^{ik\\theta}=A+iB\\sqrt3~. Find rational A and B.",
  b,start(2,1),["-9/2","9/2"],"The base has modulus ~\\sqrt3~ and argument ~\\pi/6~.",
  "Raising to the fourth power gives ~9e^{2\\pi i/3}~.",
  "Expanding gives ~-9/2+(9\\sqrt3/2)i~.","ordered");
ask("A unit base","Find ~\\sum_{k=0}^{9}\\binom9k\\cos(2k\\pi/3)~.",
  b,start(4,0),-1,"First simplify ~1+e^{2\\pi i/3}~.",
  "The base is ~e^{i\\pi/3}~, so the ninth power is ~e^{3\\pi i}=-1~.",
  "The cosine sum is its real part, ~-1~.");
ask("A collapsed sum","For positive integer n, evaluate ~\\sum_{k=0}^n\\binom nk\\cos(k\\pi)~.",
  b,start(6,0),0,"The complex base can vanish.",
  "Here ~e^{i\\pi}=-1~, so the full expansion equals ~(1-1)^n~.",
  "This is zero for positive n. No argument of zero is needed.");
ask("The exponent in the phase","When ~0<\\theta<\\pi~, write ~\\sum_{k=0}^{11}\\binom{11}k\\sin(k\\theta)=(2\\cos(\\theta/2))^{11}\\sin(A\\theta)~. Find A valid for every such angle.",
  b,start(3,1),"11/2","Multiply the half-angle by 11.",
  "The binomial expansion has phase factor ~e^{11i\\theta/2}~.",
  "Taking the imaginary part gives ~A=11/2~.");

section("Alternate the signs",undefined,11,[11,12,14,15],
  "Multiplication by ~(-1)^k~ changes ~z^k~ to ~(-z)^k~. Thus the full sum becomes ~(1-z)^n~. For ~z=e^{i\\theta}~, factor the difference to obtain ~1-z=-2i\\sin(\\theta/2)e^{i\\theta/2}~. Keep the quarter-turn contributed by ~-i~.",
  ["Reverse the odd steps","Let ~z=e^{i\\pi/3}~. Then ~1-z=1/2-i\\sqrt3/2=e^{-i\\pi/3}~. The alternating sum for ~n=3~ equals ~e^{-i\\pi}=-1~. Without alternating signs the sum is ~(1+z)^3=3\\sqrt3 i~."]);
ask("Read an alternating expansion","Which expression equals ~\\sum_{k=0}^6(-1)^{k+1}\\binom6k z^k~?",
  c,start(3,0),"~-(1-z)^6~","Separate the leading negative sign.",
  "Write ~(-1)^{k+1}=-(-1)^k~.",
  "After factoring out the minus sign, the complete expansion is ~(1-z)^6~.",["~-(1-z)^6~","~(1-z)^6~","~(1+z)^6-1~"]);
ask("A signed sine sum","Write ~\\sum_{k=0}^4(-1)^k\\binom4k\\sin(k\\pi/3)=B\\sqrt3~. Find rational B.",
  c,start(4,1),"1/2","Raise ~e^{-i\\pi/3}~ to the fourth power.",
  "The complex sum is ~e^{-4\\pi i/3}=e^{2\\pi i/3}~.",
  "Its imaginary part is ~\\sqrt3/2~, so ~B=1/2~.");
ask("Opposite quarter turns","Give the real and imaginary parts of ~\\sum_{k=0}^5(-1)^k\\binom5k i^k~.",
  c,start(5,1),[-4,4],"Compare with the conjugate of the fifth power of ~1+i~.",
  "The result is ~(1-i)^5=-4(1-i)~.",
  "Its coordinates are ~-4,4~.","ordered");
ask("Subtract a missing constant","Find ~\\sum_{k=1}^6(-1)^k\\binom6k\\cos(k\\pi/3)~.",
  c,start(6,1),0,"Restore index zero to use the complete binomial.",
  "The full complex sum is ~e^{-2\\pi i}=1~.",
  "Removing the initial 1 leaves zero.");
ask("The missing rotation","A proposed identity is ~1-e^{i\\theta}=2\\sin(\\theta/2)e^{i\\theta/2}~. What real and imaginary parts of a constant multiplier on the right would correct it for all angles?",
  c,start(2,0),[0,-1],"Factor out the middle exponential.",
  "The remaining difference is ~e^{-i\\theta/2}-e^{i\\theta/2}=-2i\\sin(\\theta/2)~.",
  "The required multiplier is ~-i~, with coordinates ~0,-1~.","ordered");

section("Separate the two parities",undefined,10,[16,17,19],
  "Let ~F(z)=(1+z)^n~. Even-index terms are unchanged by ~z\\mapsto-z~, while odd-index terms switch sign. The even contribution is ~[F(z)+F(-z)]/2~ and the odd contribution is ~[F(z)-F(-z)]/2~. At ~z=i~, the odd contribution is purely imaginary.",
  ["Alternate within one parity","When ~n=7~, ~(1+i)^7=8-8i~. Its real part gives ~1-\\binom72+\\binom74-\\binom76=8~. The imaginary part gives ~\\binom71-\\binom73+\\binom75-\\binom77=-8~. Multiplying the imaginary coefficient by i gives the odd vector sum."]);
ask("Even indices at one","Evaluate ~\\binom{10}0+\\binom{10}2+\\cdots+\\binom{10}{10}~.",
  d,start(6,0),512,"Average the expansions at 1 and ~-1~.",
  "The even contribution is ~[2^{10}+0^{10}]/2~.",
  "It equals ~2^9=512~.");
ask("Odd powers of i","Find the imaginary part of ~\\binom51 i+\\binom53 i^3+\\binom55 i^5~.",
  d,start(5,1),-4,"The signs of the imaginary parts alternate.",
  "We obtain ~5-10+1~.",
  "This gives ~-4~, matching the imaginary part of ~(1+i)^5~.");
ask("An alternating even sum","Evaluate ~\\sum_{j=0}^4(-1)^j\\binom9{2j}~.",
  d,start(7,0),16,"Real powers of i with even exponent supply these signs.",
  "The sum is the real part of ~(1+i)^9=16(1+i)~.",
  "Its real part is 16.");
ask("Retain odd weights","Find ~\\sum_{k\\text{ odd},\\,1\\le k\\le5}\\binom5k 2^k~.",
  d,start(4,1),122,"Take the difference at 2 and ~-2~.",
  "The odd terms give ~[(1+2)^5-(1-2)^5]/2~.",
  "Since ~(-1)^5=-1~, this equals ~(243+1)/2=122~.");
ask("Zero real part","Find the smallest positive n such that ~\\sum_{k=0}^n\\binom nk\\cos(k\\pi/2)=0~.",
  d,start(6,1),2,"Which power of ~1+i~ first reaches the imaginary axis?",
  "The cosine sum is ~2^{n/2}\\cos(n\\pi/4)~.",
  "The first zero occurs at ~n\\pi/4=\\pi/2~, so ~n=2~.");

section("Deal with an index weight",undefined,12,[21,22,24,26],
  "For ~k\\ge1~, ~k\\binom nk=n\\binom{n-1}{k-1}~. Substitute ~j=k-1~ to get ~\\sum_{k=1}^n k\\binom nk z^k=nz(1+z)^{n-1}~. The extra z is essential. For a factor ~k(k-1)~ the same method removes two powers.",
  ["An index-weighted sum","Take ~n=4,z=i~. The sum is ~4i(1+i)^3=4i(-2+2i)=-8-8i~. Directly the terms give ~4i-12-12i+4~, agreeing in both coordinates."]);
ask("Change a binomial row","Find A and B so that ~k\\binom{12}k=A\\binom{B}{k-1}~ for ~1\\le k\\le12~ using the preceding row.",
  e,start(4,0),[12,11],"Cancel k in the factorial formula.",
  "The expression becomes ~12! / ((k-1)!(12-k)!)~.",
  "Extract the factor 12 to leave ~12\\binom{11}{k-1}~.","ordered");
ask("Weigh the fifth row","Give the real and imaginary parts of ~\\sum_{k=1}^5 k\\binom5k i^k~.",
  e,start(5,1),[0,-20],"Reduce to the fourth power.",
  "The sum is ~5i(1+i)^4=5i(-4)~.",
  "This is ~-20i~, with coordinates ~0,-20~.","ordered");
ask("A real special case","Evaluate ~\\sum_{k=1}^8 k\\binom8k~.",
  e,start(3,1),1024,"Substitute ~z=1~ in the weighted identity.",
  "The sum is ~8(1+1)^7~.",
  "Multiplying ~8\\cdot128~ gives 1024.");
ask("A weighted cosine sum","Evaluate ~\\sum_{k=1}^6 k\\binom6k\\cos(k\\pi/2)~.",
  e,start(6,1),24,"Take the real part after multiplying by ~6i~.",
  "We have ~6i(1+i)^5=6i(-4-4i)~.",
  "The result is ~24-24i~, whose real part is 24.");
ask("Remove two indices","For ~n\\ge2~, write ~\\sum_{k=2}^n k(k-1)\\binom nk z^k=n(n-1)z^a(1+z)^{n-b}~ via reindexing. Enter a and b.",
  e,start(4,1),[2,2],"Apply the index identity twice.",
  "The coefficient is ~n(n-1)\\binom{n-2}{k-2}~.",
  "Setting ~j=k-2~ leaves ~z^2~ outside the expansion of power ~n-2~.","ordered");
ask("A second weight","Evaluate the real part of ~\\sum_{k=2}^5 k(k-1)\\binom5k i^k~.",
  e,start(5,1),40,"Use the factor ~5\\cdot4\\,i^2~.",
  "The sum is ~-20(1+i)^3=-20(-2+2i)~.",
  "Its real part is 40.");
ask("A squared weight","Give the real and imaginary parts of ~\\sum_{k=0}^3 k^2\\binom3k i^k~.",
  e,start(3,0),[-12,-6],"Use ~k^2=k(k-1)+k~ or evaluate the three non-zero terms.",
  "Direct expansion gives ~3i+12i^2+9i^3~.",
  "Collecting terms yields ~-12-6i~.","ordered");

section("Check angles, endpoints and weights",undefined,7,[28,29,30],
  "Test any proposed identity at ~z=1~ or ~z=i~. Compare an expansion with its conjugate. A parity filter uses half the sum or difference. An index weight also changes the power of the binomial.",
  ["Restore an endpoint after weighting","For ~n=4,z=i~, the weighted sum over ~1\\le k\\le3~ omits the final term ~4i^4=4~. From the complete result ~-8-8i~ subtract 4, giving ~-12-8i~. The term at zero needs no adjustment because its weight is zero."]);
ask("Two signed factors","Let ~z=e^{4\\pi i/3}~. Write ~(1+z)^4=A+iB\\sqrt3~. Give rational A and B.",
  b,start(8,1),["-1/2","1/2"],"Raise the signed scale to the fourth power.",
  "The scale ~-1~ becomes 1 and the phase becomes ~8\\pi/3~.",
  "Reducing by ~2\\pi~ gives ~e^{2\\pi i/3}=(-1+i\\sqrt3)/2~.","ordered");
ask("Remove an odd endpoint","Find ~\\binom61-\\binom63~ by starting with the imaginary part of ~(1+i)^6~ and correcting the final odd term.",
  d,start(6,1),-14,"The complete odd coefficient sum includes ~\\binom65~ with a positive sign.",
  "The imaginary part of ~(1+i)^6~ is ~-8~.",
  "Subtract ~\\binom65=6~ to obtain ~-14~.");
ask("A weighted alternating sum","Give the real and imaginary parts of ~\\sum_{k=1}^4(-1)^k k\\binom4k i^k~.",
  e,start(4,1),[-8,8],"Replace i by ~-i~ in the weighted identity.",
  "The conjugate of ~4i(1+i)^3=-8-8i~ is the required sum.",
  "Thus its real part is ~-8~ and its imaginary part is 8.","ordered");

export const fp2BinomialSumsDeck=assemble(advancedLessons.find(l=>l.id==="fp2BinomialSums")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"What changes in a rotating sum when the lengths follow a row of binomial coefficients?",
  objective:"Use complex binomial powers to evaluate paired trigonometric sums with signs, missing terms and index weights.",
  success:"I can distinguish a binomial from a geometric sum, retain the signed scale and reindex weighted terms.",
  codes:"9231 Further Pure Mathematics 2 · Complex numbers · 2.5",
  homework:"Find both parts of ~(1+e^{i\\pi/3})^6~. Sum the even powers in the expansion of ~(1+2i)^4~. Evaluate ~\\sum_{k=1}^5 k^2\\binom5k~.",
  examples,notes:[
    ["Expansion","Combine matching cosine and sine sums before simplifying."],
    ["Half-angle","Keep the sign of ~2\\cos(\\theta/2)~ in integer powers."],
    ["Alternating signs","Substitute ~-z~ for z to reverse the odd terms."],
    ["Parity","The average keeps even powers. Half the difference keeps odd powers."],
    ["Weights","Reindex carefully and retain the power removed from the sum."]
  ]
});
