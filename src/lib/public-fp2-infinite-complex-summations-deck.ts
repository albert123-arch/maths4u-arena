import {advancedLessons} from "./public-advanced-lessons";
import type {FP2InfiniteComplexSumsModel} from "./public-fp2-infinite-complex-summations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2InfiniteComplexSumsModel>();
const a="fp2InfiniteComplexSumsTest",b="fp2InfiniteComplexSumsLimit",c="fp2InfiniteComplexSumsShift",d="fp2InfiniteComplexSumsParameter",e="fp2InfiniteComplexSumsTail";
const start=(...v:number[])=>[...v,0];

section("Decide whether a limit exists",undefined,10,[1,2,4],
  "For first term ~a\\ne0~ and ratio q, the sum of n terms is ~S_n=a(1-q^n)/(1-q)~ when ~q\\ne1~. If ~\\lvert q\\rvert<1~, then ~\\lvert q^n\\rvert=\\lvert q\\rvert^n\\to0~ and the sum tends to ~a/(1-q)~. For ~\\lvert q\\rvert\\ge1~ the terms fail to approach zero, so the series diverges.",
  ["Returning to zero is not enough","With first term 1 and ~q=i~, partial sums repeat ~1,1+i,i,0~. The subsequences at indices ~4k~ and ~4k+1~ have different limits. With ~q=3i/4~, the last term shrinks and the limiting sum is ~1/(1-3i/4)=(16+12i)/25~."]);
ask("Measure a complex ratio","For ~q=(3-4i)/6~, give ~\\lvert q\\rvert~ as a fraction and decide whether the powers can be summed to infinity. Enter the modulus.",
  a,start(4,0),"5/6","Use Pythagoras on the numerator.",
  "The numerator has modulus ~\\sqrt{3^2+4^2}=5~.",
  "Hence ~\\lvert q\\rvert=5/6<1~ and the series of powers converges.");
ask("A repeating path","A geometric series starting at 1 has ratio ~-i~. Why does it fail to converge?",
  a,start(8,1),"Its terms all have modulus one","Check the necessary condition on individual terms.",
  "Each term has modulus ~\\lvert-i\\rvert^k=1~.",
  "The terms cannot approach zero, even though the partial sums remain bounded.",["Its partial sums grow without bound","Its terms all have modulus one","The ratio has negative imaginary part"]);
ask("A parameter interval","Let ~q=(t+2i)/3~ for real t. Express the convergence condition for ~\\sum_{k=0}^\\infty q^k~ as ~t^2<A~. Find A.",
  a,start(5,0),5,"Compare the squared modulus with one.",
  "The squared modulus is ~(t^2+4)/9~.",
  "Requiring ~t^2+4<9~ gives ~t^2<5~ with both endpoints excluded.");
ask("Which ratios work?","How many of ~-3/4,\\,i,\\,(2+i)/2,\\,(1-i)/2,\\,0~ give a convergent geometric series starting at 1?",
  a,start(6,1),3,"Include the case where every term after the first vanishes.",
  "The squared moduli are ~9/16,1,5/4,1/2,0~ respectively.",
  "Three are strictly below one, so three series converge.");
ask("A hidden ratio","For ~\\sum_{k=0}^\\infty (1+i)^{2k}/5^k~, give the real and imaginary parts of the common ratio.",
  a,start(3,0),[0,"2/5"],"Compare successive terms as k increases by one.",
  "The ratio is ~(1+i)^2/5=2i/5~.",
  "Its coordinates are ~0,2/5~ and its modulus is below one.","ordered");

section("Take two sums at once",undefined,10,[6,7,9,10],
  "Suppose ~q=r e^{i\\theta}~ with real ~\\lvert r\\rvert<1~. The sum of ~q^k~ from zero to infinity is ~1/(1-q)~. Multiply by the conjugate of the denominator. With ~D=1-2r\\cos\\theta+r^2~, the cosine sum is ~(1-r\\cos\\theta)/D~ and the sine sum is ~r\\sin\\theta/D~.",
  ["Weights of one half","Take ~r=1/2,\\theta=\\pi/2~. We get ~q=i/2~, so ~1/(1-q)=(1+i/2)/(5/4)=4/5+2i/5~. Therefore the cosine sum is ~4/5~ and the sine sum is ~2/5~. Negating the angle conjugates the sum."]);
ask("A smaller ratio","Give the real and imaginary parts of ~\\sum_{k=0}^\\infty(i/3)^k~.",
  b,start(3,0),["9/10","3/10"],"Multiply by ~1+i/3~ above and below.",
  "The ratio has modulus ~1/3~, so the sum is ~1/(1-i/3)~.",
  "Rationalising gives ~(1+i/3)/(10/9)=9/10+3i/10~.","ordered");
ask("Reverse each angle","Find the cosine and sine sums, in order, for angles ~-k\\pi/2~ weighted by ~2^{-k}~ from ~k=0~ to infinity.",
  b,start(5,1),["4/5","-2/5"],"Take the conjugate of the positive-angle sum.",
  "The ratio is ~-i/2~ with modulus ~1/2~.",
  "Thus the sum is ~1/(1+i/2)=(4-2i)/5~, giving the two coordinates.","ordered");
ask("A non-axial ratio","For ~q=\\tfrac12 e^{i\\pi/3}~, find ~D=(1-q)(1-\\overline q)~ and the real part of ~1/(1-q)~, in that order.",
  b,start(4,0),["3/4",1],"Use the real cosine coefficient in the numerator.",
  "With ~r=1/2~ and ~\\cos\\theta=1/2~, we get ~D=1-1/2+1/4=3/4~.",
  "The real numerator is ~1-1/4=3/4~, so the real part is 1.","ordered");
ask("A weighted sine sum","Write ~\\sum_{k=0}^\\infty 2^{-k}\\sin(k\\pi/3)=B\\sqrt3~. Find rational B.",
  b,start(7,0),"1/3","Use the imaginary numerator with ~D=3/4~.",
  "The ratio has modulus ~1/2~ and the imaginary numerator is ~\\tfrac12\\sin(\\pi/3)=\\sqrt3/4~.",
  "Dividing by ~3/4~ gives ~\\sqrt3/3~, hence ~B=1/3~.");
ask("A complex first term","Find the real and imaginary parts of ~\\sum_{k=0}^\\infty(2-i)(-i/2)^k~.",
  b,start(6,1),["6/5","-8/5"],"Multiply the complete sum for first term 1 by ~2-i~.",
  "The ratio has modulus ~1/2~, so the sum is ~(2-i)(4-2i)/5~.",
  "Expanding gives ~(6-8i)/5~.","ordered");

section("Start at the correct power",undefined,11,[11,12,14,15],
  "For ~\\lvert q\\rvert<1~, starting at index m gives ~\\sum_{k=m}^{\\infty}q^k=q^m/(1-q)~. Alternatively subtract the first m terms. If the exponents jump by d, use ratio ~q^d~ and keep the actual first term.",
  ["Start at power two","Let ~q=(1+i)/2~. Its modulus is ~1/\\sqrt2~ and ~1/(1-q)=1+i~. The sum beginning at power one is ~i~ after subtracting 1. Removing q as well gives ~(-1+i)/2~. This agrees with ~q^2/(1-q)=(i/2)(1+i)~."]);
ask("Drop the constant","Give the real and imaginary parts of ~\\sum_{k=1}^\\infty (i/3)^k~.",
  c,start(4,0),["-1/10","3/10"],"Compare with the series beginning at zero.",
  "Since ~\\lvert i/3\\rvert<1~, the complete sum is ~(9+3i)/10~.",
  "Subtract 1 to obtain ~(-1+3i)/10~.","ordered");
ask("Start at the cube","Let ~q=(1+i)/2~. Give the real and imaginary parts of ~\\sum_{k=3}^\\infty q^k~.",
  c,start(4,1),["-1/2",0],"The series from power two includes one extra term.",
  "The example gives ~(-1+i)/2~ from power two onwards.",
  "Subtracting ~q^2=i/2~ leaves ~-1/2~ with zero imaginary part.","ordered");
ask("A step of two","Evaluate ~\\sum_{k=0}^\\infty(i/2)^{2k}~.",
  c,start(2,0),"4/5","Square the base to obtain the actual ratio.",
  "The terms form a geometric series with first term 1 and ratio ~-1/4~.",
  "Its sum is ~1/(1+1/4)=4/5~.");
ask("Odd powers only","Find the imaginary part of ~\\sum_{k=0}^\\infty(i/3)^{2k+1}~.",
  c,start(5,1),"3/10","Separate the first factor ~i/3~.",
  "The ratio is ~-1/9~, so the sum is ~(i/3)/(1+1/9)~.",
  "This is ~3i/10~, giving imaginary part ~3/10~.");
ask("Weight or index?","For ~T=\\sum_{k=1}^\\infty 2^{-k}e^{i(k+1)\\pi/2}~, give the real and imaginary parts.",
  c,start(6,1),["-2/5","-1/5"],"Evaluate the first term before finding the ratio.",
  "At ~k=1~ the first term is ~-1/2~. The common ratio is ~i/2~.",
  "Hence ~T=(-1/2)(4+2i)/5=(-2-i)/5~.","ordered");

section("Recover an unknown ratio",undefined,10,[16,17,19],
  "With first term 1 and ratio ~q=ai~ for real ~\\lvert a\\rvert<1~, write ~S=X+iY=(1+ai)/(1+a^2)~. Then ~Y=aX~ and ~X^2+Y^2=X~. Check any recovered value in the convergence interval.",
  ["Two coordinates determine the sign","Suppose ~S=(25+15i)/34~. Its imaginary part divided by its real part gives ~a=15/25=3/5~. This lies between ~-1~ and 1 and gives ~X=1/(1+9/25)=25/34~. Using the real part alone would allow both signs."]);
ask("A positive parameter","Let ~0<a<1~ and ~\\sum_{k=0}^\\infty(ai)^k~ have real part ~16/25~. Find a.",
  d,start(4,0),"3/4","Solve for the square first.",
  "From ~1/(1+a^2)=16/25~ we get ~a^2=9/16~.",
  "Positivity selects ~3/4~, which satisfies the convergence test.");
ask("A negative imaginary part","For first term 1 and ratio ~ai~, the sum is ~(100-70i)/149~. Determine real a.",
  d,start(5,1),"-7/10","Use the ratio of the two coordinates.",
  "We have ~a=Y/X=-70/100=-7/10~.",
  "Its modulus is below one and ~1/(1+a^2)=100/149~, verifying both coordinates.");
ask("Reject an impossible sum","Which real part is impossible for ~1/(1-ai)~ with ~a~ real and ~\\lvert a\\rvert<1~?",
  d,start(3,0),"~1/2~","Find the range of ~1+a^2~.",
  "The denominator lies in ~[1,2)~, so the real part is in ~(1/2,1]~.",
  "The value ~1/2~ would require ~\\lvert a\\rvert=1~. The other two occur at ~a=0~ and ~a=1/3~.",["~1~","~9/10~","~1/2~"]);
ask("Discard the second root","For ~0<a<1~, the imaginary part of ~\\sum_{k=0}^\\infty(ai)^k~ is ~12/25~. Find a.",
  d,start(8,0),"3/4","Rearrange to a quadratic.",
  "From ~a/(1+a^2)=12/25~, the equation is ~12a^2-25a+12=0~.",
  "It factors as ~(4a-3)(3a-4)=0~. Reject ~4/3~ and retain ~3/4~.");
ask("Work backwards without a special form","A convergent geometric series with first term 1 sums to ~2-i~. Give the real and imaginary parts of its ratio.",
  d,start(6,1),["3/5","-1/5"],"Rearrange ~S=1/(1-q)~.",
  "We obtain ~q=1-1/(2-i)=1-(2+i)/5~.",
  "Thus ~q=(3-i)/5~ and its squared modulus is ~2/5<1~.","ordered");

section("Measure the tail",undefined,12,[21,22,24,26],
  "After n terms starting at power zero the omitted series begins with ~aq^n~. The remainder is ~R_n=aq^n/(1-q)=S_\\infty q^n~. Its length is ~\\lvert S_\\infty\\rvert\\,\\lvert q\\rvert^n~. Compare this exact distance with the required tolerance.",
  ["An exact stopping rule","Choose ~q=i/2~ and first term ~a=1-q~. Then ~S_\\infty=1~ and ~R_n=(i/2)^n~. For distance strictly below ~1/100~, six terms leave ~1/64~ and seven leave ~1/128~. The first acceptable count is seven."]);
ask("The remainder direction","With ratio ~i/2~ and first term ~1-i/2~, give the real and imaginary parts of the remainder after five terms.",
  e,start(5,0),[0,"1/32"],"The limit is 1. Raise the ratio to the number of terms.",
  "The remainder is ~(i/2)^5=i/32~.",
  "Its real part is zero and its imaginary part is ~1/32~.","ordered");
ask("Change the decay rate","For ratio ~3i/4~ and first term ~1-3i/4~, find the distance to the limit after four terms.",
  e,start(4,1),"81/256","Take the modulus of the remainder.",
  "The limiting sum is 1 and the ratio has modulus ~3/4~.",
  "The distance is ~(3/4)^4=81/256~.");
ask("Include the scale","A geometric series has sum ~3+4i~ and ratio ~-i/2~. Find the modulus of the remainder after three terms.",
  e,start(3,0),"5/8","Use the modulus of the entire sum.",
  "The sum has modulus 5, and the ratio has modulus ~1/2~.",
  "Thus ~\\lvert R_3\\rvert=5(1/2)^3=5/8~.");
ask("Equality is not enough","If ~\\lvert S_\\infty\\rvert=1~ and ~\\lvert q\\rvert=1/2~, how many terms are first needed to make the error strictly less than ~1/64~?",
  e,start(6,0),7,"Test the boundary value explicitly.",
  "After six terms the error is exactly ~1/64~, which fails the strict inequality.",
  "The next error is ~1/128~, so seven terms suffice and are minimal.");
ask("Error from two observations","A geometric series has non-zero sum. After three terms the error modulus is ~1/8~ and after five it is ~1/32~. Determine ~\\lvert q\\rvert~.",
  e,start(3,1),"1/2","Divide the two error lengths.",
  "Two additional terms multiply the length by ~\\lvert q\\rvert^2=(1/32)/(1/8)=1/4~.",
  "Taking the non-negative square root gives ~1/2~.");
ask("An individual coordinate","The first term is 1 and ~q=i/2~. Find the real part of ~S_\\infty-S_4~.",
  e,start(4,0),"1/20","The fourth power of the ratio is real.",
  "The limit is ~(4+2i)/5~. Multiply by ~q^4=1/16~ to obtain the remainder.",
  "Its real part is ~4/80=1/20~.");
ask("Compare with a bound","For first term 1 and ~q=i/2~, the sum of the lengths of all omitted terms after n steps is ~2(1/2)^n~. Find the square of the ratio of the actual error length to this bound.",
  e,start(7,0),"1/5","The powers of one half cancel in the comparison.",
  "The exact squared length is ~\\lvert(4+2i)/5\\rvert^2(1/4)^n=(4/5)(1/4)^n~.",
  "Divide by the squared bound ~4(1/4)^n~ to obtain ~1/5~.");

section("Test the result in the original series",undefined,7,[28,29,30],
  "A plausible algebraic fraction alone cannot establish convergence. Check the ratio and the first term. Reverse the calculation by multiplying a proposed limit by ~1-q~ and verifying the numerator.",
  ["Audit a proposed answer","For first term 1 and ratio ~2i~, substitution into ~1/(1-q)~ gives ~(1+2i)/5~. The terms actually have lengths ~2^k~. They grow, so the expression is not a sum to infinity. The same fraction is valid algebraically as a reciprocal."]);
ask("A false convergence test","A learner says ~\\sum_{k=0}^\\infty ((3+4i)/5)^k~ converges because its ratio is not 1. Give the squared modulus of the ratio.",
  a,start(8,1),1,"Compare with one using both coordinates.",
  "The squared modulus is ~(9+16)/25=1~.",
  "The terms have constant modulus one and the series diverges.");
ask("A shifted conjugate","Find the real and imaginary parts of ~\\sum_{k=2}^\\infty ((1-i)/2)^k~.",
  c,start(5,1),["-1/2","-1/2"],"Reflect the worked sum starting at power two.",
  "The ratio is the conjugate of ~(1+i)/2~ with the same modulus below one.",
  "Conjugating ~(-1+i)/2~ gives ~(-1-i)/2~.","ordered");
ask("Check an inverse problem","A convergent geometric series starting at 1 has sum ~S=(25+20i)/41~ and ratio ~ai~ for real a. Give a and the squared modulus of S.",
  d,start(8,0),["4/5","25/41"],"Use ~a=Y/X~ and the relation between coordinates.",
  "We have ~a=20/25=4/5~, within the convergence interval.",
  "Since ~X^2+Y^2=X~, the squared modulus is ~25/41~.","ordered");

export const fp2InfiniteComplexSumsDeck=assemble(advancedLessons.find(l=>l.id==="fp2InfiniteComplexSums")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"Does a walk that comes back to the origin infinitely often have to converge?",
  objective:"Test geometric convergence, find exact sine and cosine sums and control the error left after a finite number of terms.",
  success:"I can check the ratio, account for an index shift and reject a parameter outside the convergence interval.",
  codes:"9231 Further Pure Mathematics 2 · Complex numbers · 2.5",
  homework:"Sum ~\\sum_{k=1}^\\infty(-i/4)^k~. Find the positive a below one for which the real part of ~1/(1-ai)~ is ~25/29~. For a series with sum 2 and ratio ~i/3~, find the least term count giving error below ~1/1000~.",
  examples,notes:[
    ["Convergence","A geometric series with non-zero first term requires ~\\lvert q\\rvert<1~."],
    ["Coordinates","Multiply by the conjugate of the denominator before reading the two sums."],
    ["Start","The series from power m starts at ~q^m~."],
    ["Inverse problems","Substitute every candidate into the original convergence condition."],
    ["Error","For n terms from exponent zero, ~R_n=S_\\infty q^n~."]
  ]
});
