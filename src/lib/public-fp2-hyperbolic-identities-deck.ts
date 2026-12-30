import {advancedLessons} from "./public-advanced-lessons";
import type {FP2HyperbolicIdentitiesModel} from "./public-fp2-hyperbolic-identities-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2HyperbolicIdentitiesModel>();
const a="fp2IdentityCore",b="fp2IdentityBounded",c="fp2IdentityGap",d="fp2IdentitySign",e="fp2IdentityRule";
const start=(...v:number[])=>[...v,0];

section("Prove the difference of squares",undefined,10,[1,2,4],
  "Begin with the exponential definitions. The two factors of ~\\cosh^2x-\\sinh^2x~ simplify separately. The result holds for every real input.",
  ["Why the difference is constant","We have ~\\cosh x+\\sinh x=e^x~ and ~\\cosh x-\\sinh x=e^{-x}~. Multiply to obtain ~\\cosh^2x-\\sinh^2x=e^xe^{-x}=1~. Replacing the minus with plus would add ~2\\sinh^2x~, which varies with x."]);
ask("Recognise a product","Evaluate ~(\\cosh 7-\\sinh 7)(\\cosh 7+\\sinh 7)~ exactly.",
  a,start(2,0),1,"Keep the two factors together.",
  "The factors simplify to ~e^{-7}~ and ~e^7~.",
  "Their product is ~e^0=1~.");
ask("Cancel matching terms","Simplify ~6\\cosh^2t-6\\sinh^2t+5~ to a constant.",
  a,start(3,0),11,"First take out a common factor.",
  "The first two terms give ~6(\\cosh^2t-\\sinh^2t)=6~.",
  "Adding 5 gives 11.");
ask("Detect a false claim","At an input where ~\\sinh x=-2~, what is ~\\cosh^2x+\\sinh^2x~?",
  a,start(-4,1),9,"A sum of squares does not cancel.",
  "The identity gives ~\\cosh^2x=1+4=5~.",
  "The required sum is ~5+4=9~, disproving a constant value of one.");
ask("Eliminate one square","Which expression equals ~4\\cosh^2x-3\\sinh^2x~ for all real x?",
  a,start(1,0),"~4+\\sinh^2x~","Replace only the cosh term.",
  "Use ~\\cosh^2x=1+\\sinh^2x~.",
  "Expansion gives ~4+4\\sinh^2x-3\\sinh^2x=4+\\sinh^2x~.",["~1+\\sinh^2x~","~4+\\sinh^2x~","~4-\\sinh^2x~","~7\\sinh^2x~"]);
ask("Recover a constant coefficient","For which k is ~\\cosh^2t+k\\sinh^2t~ independent of t?",
  a,start(0,1),-1,"Isolate the coefficient of the variable square.",
  "The expression becomes ~1+(1+k)\\sinh^2t~.",
  "Since the square varies, ~1+k=0~ and ~k=-1~.");

section("Divide by a positive square",undefined,10,[6,7,9,10],
  "Divide ~\\cosh^2x-\\sinh^2x=1~ throughout by ~\\cosh^2x~. This denominator is at least one. Rearrange to obtain ~\\tanh^2x+\\operatorname{sech}^2x=1~.",
  ["Choose the positive square root","If ~\\tanh x=-8/17~, then ~\\operatorname{sech}^2x=1-64/289=225/289~. The reciprocal of cosh is positive. Hence ~\\operatorname{sech}x=15/17~ even though the input is negative."]);
ask("Find a complementary square","Given ~\\tanh u=7/25~, calculate ~\\operatorname{sech}^2u~.",
  b,start(2,0),"576/625","Square the given value first.",
  "The tanh square is ~49/625~.",
  "Subtract it from 1 to obtain ~576/625~.");
ask("Choose the sign of sech","Given ~\\tanh u=-12/13~, find ~\\operatorname{sech}u~.",
  b,start(-3,1),"5/13","The sign of sech follows from cosh.",
  "Its square is ~1-144/169=25/169~.",
  "Only the positive root ~5/13~ is possible.");
ask("Choose the sign of tanh","For ~x<0~, ~\\operatorname{sech}x=24/25~. Find ~\\tanh x~.",
  b,start(-5,0),"-7/25","Tanh has the same sign as its input.",
  "We get ~\\tanh^2x=1-576/625=49/625~.",
  "The required root is ~-7/25~.");
ask("A quotient of squares","For real x, simplify ~\\frac{1-\\tanh^2x}{\\operatorname{sech}^2x}~ to a number.",
  b,start(0,1),1,"Replace the numerator before cancelling.",
  "The numerator is exactly ~\\operatorname{sech}^2x~.",
  "This quantity never vanishes, so the quotient is 1.");
ask("Where does equality occur?","Given ~\\tanh^2x+\\operatorname{sech}^2x=2\\operatorname{sech}^2x~, find ~\\tanh^2x~.",
  b,start(4,1),"1/2","You only need the squares.",
  "The left side is 1, giving ~\\operatorname{sech}^2x=1/2~.",
  "Thus ~\\tanh^2x=1-1/2=1/2~.");

section("Divide with a restriction",undefined,11,[11,12,14,15],
  "For ~x\\ne0~, division by ~\\sinh^2x~ gives ~\\coth^2x-1=\\operatorname{cosech}^2x~. Carry the exclusion through any cancellation.",
  ["A missing point after simplification","At all allowed inputs ~\\coth^2x-\\operatorname{cosech}^2x=1~. Neither original term exists at zero. Its graph is the line of height 1 with the point ~(0,1)~ removed."]);
ask("A reciprocal square","Given ~\\coth v=13/5~, find ~\\operatorname{cosech}^2v~.",
  c,start(2,1),"144/25","The identity has a difference on the left.",
  "Compute ~\\coth^2v=169/25~.",
  "Subtract 1 to get ~144/25~.");
ask("A negative branch","Given ~\\operatorname{cosech}t=-8/15~, find ~\\coth t~.",
  c,start(-3,1),"-17/15","Coth and cosech have the same sign.",
  "The square is ~1+64/225=289/225~.",
  "Since the input is negative, the value is ~-17/15~.");
ask("The forbidden argument","For ~f(t)=\\coth^2(3t-2)-\\operatorname{cosech}^2(3t-2)~, which t is missing from the domain?",
  c,start(0,0),"2/3","Use the unsimplified expression.",
  "Both denominators contain ~\\sinh(3t-2)~, which vanishes at ~3t-2=0~.",
  "The value ~2/3~ stays excluded even though f is constant elsewhere.");
ask("Rearrange a ratio","Given ~x\\ne0~, simplify ~\\frac{\\coth^2x-1}{\\operatorname{cosech}^2x}+4~.",
  c,start(4,0),5,"Check that the denominator cannot vanish on this domain.",
  "The numerator is ~\\operatorname{cosech}^2x~. This is positive for all allowed inputs.",
  "The fraction equals 1 and the result is 5.");
ask("An impossible value","How many real inputs satisfy ~\\coth^2x=3/4~?",
  c,start(-1,1),0,"Compare with one on the domain.",
  "We have ~\\coth^2x=1+\\operatorname{cosech}^2x>1~ wherever coth exists.",
  "This rules out ~3/4~ and zero is excluded. There are no solutions.");

section("Select the correct branch",undefined,10,[16,17,19],
  "On ~X=\\cosh t,\\ Y=\\sinh t~ the point satisfies ~X^2-Y^2=1~ with ~X\\ge1~. The sign of Y is determined by t.",
  ["Recover the argument sign","Given ~\\cosh t=37/12~ and ~t<0~, we get ~\\sinh^2t=1369/144-1=1225/144~. The lower point has ~\\sinh t=-35/12~. Dividing by cosh gives ~\\tanh t=-35/37~."]);
ask("The lower point","For ~t<0~, ~\\cosh t=5/3~. Find ~\\sinh t~.",
  d,start(2,1),"-4/3","Subtract one from the cosh square.",
  "The sinh square is ~25/9-1=16/9~.",
  "Negative t puts the point below the axis, so ~\\sinh t=-4/3~.");
ask("The upper point","For ~u>0~, ~\\cosh u=17/8~. Find ~\\tanh u~.",
  d,start(3,0),"15/17","Recover sinh first.",
  "Its square is ~289/64-1=225/64~, so ~\\sinh u=15/8~.",
  "Divide by ~17/8~ to get ~15/17~.");
ask("Reverse the recovery","Given ~\\sinh u=-3/4~, find ~\\cosh u~.",
  d,start(1,1),"5/4","The hyperbola uses only positive cosh values.",
  "The cosh square is ~1+9/16=25/16~.",
  "Take the positive root ~5/4~.");
ask("Recover two reciprocals","For ~t<0~ with ~\\cosh t=13/5~, give ~\\operatorname{sech}t~ and ~\\operatorname{cosech}t~ in order.",
  d,start(4,1),["5/13","-5/12"],"Get the sign before forming the second reciprocal.",
  "The sinh square is ~169/25-1=144/25~, giving ~\\sinh t=-12/5~.",
  "Taking both reciprocals gives ~5/13,-5/12~.","ordered");
ask("Count possible ordinates","If ~\\cosh u=1~, how many distinct values could ~\\sinh u~ take?",
  d,start(0,0),1,"At the centre the signs may agree.",
  "The square of sinh is ~1^2-1=0~.",
  "The two signed roots coincide at zero. There is one possible ordinate.");

section("Test Osborne’s rule",undefined,12,[21,22,24,26],
  "For standard circular identities written in sines and cosines, change to their hyperbolic partners and reverse a term’s sign for each pair of sine factors. This predicts a formula. Prove it separately.",
  ["A sign change with proof","From ~\\cos 2x=1-2\\sin^2x~ predict ~\\cosh 2x=1+2\\sinh^2x~. Indeed ~1+2\\sinh^2x=1+(e^{2x}-2+e^{-2x})/2=(e^{2x}+e^{-2x})/2~. This equals ~\\cosh 2x~ by definition."]);
ask("One pair of sines","Which identity is predicted by ~\\cos^2x+\\sin^2x=1~?",
  e,start(1,0),"~\\cosh^2x-\\sinh^2x=1~","Count the sine factors in each term.",
  "The term with sine squared contains one pair, so its sign changes.",
  "The prediction is ~\\cosh^2x-\\sinh^2x=1~, proved by factoring the left side.",["~\\cosh^2x+\\sinh^2x=1~","~\\sinh^2x-\\cosh^2x=1~","~\\cosh^2x-\\sinh^2x=1~","~\\cosh x-\\sinh x=1~"]);
ask("A double angle from one square","Given ~\\sinh u=-3~, find ~\\cosh(2u)~.",
  e,start(-2,0),19,"Use the verified formula involving sinh squared.",
  "Insert ~\\sinh^2u=9~ into ~1+2\\sinh^2u~.",
  "This yields ~1+18=19~.");
ask("A second form","Given ~\\cosh u=5/4~, use the fundamental identity to find ~\\cosh(2u)~.",
  e,start(2,0),"17/8","Replace the sinh square by ~\\cosh^2u-1~.",
  "Then ~1+2\\sinh^2u=2\\cosh^2u-1~.",
  "Substitution gives ~2(25/16)-1=17/8~.");
ask("An accidental match","How many real x make the incorrect general formula ~\\cosh(2x)=1-2\\sinh^2x~ true?",
  e,start(0,1),1,"Compare the proposed formula with the proved one.",
  "Equating ~1+2\\sinh^2x~ with ~1-2\\sinh^2x~ gives ~4\\sinh^2x=0~.",
  "Only ~x=0~ works. A single match is no proof.");
ask("Measure the discrepancy","At an input where ~\\sinh x=3/2~, subtract the proposed value ~1-2\\sinh^2x~ from the true value of ~\\cosh(2x)~.",
  e,start(3,1),9,"Subtract the two formulas before substituting.",
  "The difference is ~4\\sinh^2x~.",
  "This gives ~4(9/4)=9~.");
ask("Two separate arguments","In converting ~\\cos(a+b)=\\cos a\\cos b-\\sin a\\sin b~, what is the signed coefficient of ~\\sinh a\\sinh b~ in the predicted formula?",
  e,start(1,0),1,"The two sine factors may have different arguments.",
  "There is one pair of sines. Its negative sign changes to positive.",
  "The predicted coefficient is ~+1~. Expanding both hyperbolic products leaves the half sum of ~e^{a+b}~ and ~e^{-a-b}~.");
ask("A single sine factor","Given ~\\sinh u=5/12~ and ~\\cosh u=13/12~, calculate ~\\sinh(2u)~.",
  e,start(-1,0),"65/72","The circular term ~2\\sin u\\cos u~ has no pair of sines.",
  "Expanding ~2\\sinh u\\cosh u~ gives ~(e^{2u}-e^{-2u})/2=\\sinh(2u)~.",
  "Thus the answer is ~2(5/12)(13/12)=65/72~.");

section("Exit check",undefined,7,[28,29,30],
  "Choose the identity that uses the given quantity without introducing extra unknowns. State a restriction before cancelling.",
  ["A final domain check","On ~x\\ne0~, ~(\\coth^2x-1)\\sinh^2x=\\operatorname{cosech}^2x\\,\\sinh^2x=1~. Replacing the product with 1 does not make its original value at zero exist."]);
ask("Exit · a positive reciprocal","If ~\\tanh v=-20/29~, find ~\\operatorname{sech}v~.",
  b,start(-2,1),"21/29","Find the complementary square.",
  "The square is ~1-400/841=441/841~.",
  "The positive root is ~21/29~.");
ask("Exit · a negative reciprocal","Given ~\\coth v=-25/7~, find ~\\operatorname{cosech}v~.",
  c,start(-2,0),"-24/7","Recover the square then use the sign of coth.",
  "The square is ~625/49-1=576/49~.",
  "Both reciprocals of sinh and tanh are negative here, so the result is ~-24/7~.");
ask("Exit · a difference of squares","Given ~\\sinh t=2~, calculate ~\\cosh^4t-\\sinh^4t~.",
  e,start(2,0),9,"Factor first and use the fundamental identity.",
  "The factors are ~\\cosh^2t-\\sinh^2t=1~ and ~\\cosh^2t+\\sinh^2t=1+2(4)~.",
  "Their product is ~1(9)=9~.");

export const fp2HyperbolicIdentitiesDeck=assemble(advancedLessons.find(l=>l.id==="fp2HyperbolicIdentities")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Two proposed identities agree at zero. How could you reject one and prove the other for every allowed input?",
  objective:"Prove the fundamental identities, justify signs and exclusions, and use Osborne’s rule to predict formulas for verification.",
  success:"I can distinguish a sign prediction from a proof and keep the original domain in my answer.",
  codes:"9231 Further Pure Mathematics 2 · 2.1 Hyperbolic functions · Fundamental identities",
  homework:"Given ~\\tanh t=-9/41~, obtain sinh and cosh. Simplify ~(\\coth^2x-1)/(\\cosh^2x-\\sinh^2x)~ with its domain. Prove ~\\cosh(2x)=2\\cosh^2x-1~ from the exponential definitions.",
  examples,notes:[
    ["Factor","The difference of squares reduces to ~e^xe^{-x}=1~."],
    ["Divide by cosh squared","~1-\\tanh^2x=\\operatorname{sech}^2x~ holds everywhere."],
    ["Divide by sinh squared","~\\coth^2x-1=\\operatorname{cosech}^2x~ requires ~x\\ne0~."],
    ["Sign","Cosh and sech are always positive. The sign of sinh is the sign of its input."],
    ["Prediction","Count pairs of sine factors term by term and prove the result independently."]
  ]
});
