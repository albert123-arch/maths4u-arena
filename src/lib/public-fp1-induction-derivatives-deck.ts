import {advancedLessons} from "./public-advanced-lessons";
import type {FP1InductionDerivativesModel} from "./public-fp1-induction-derivatives-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1InductionDerivativesModel>();
const a="fp1ProofExpChain",b="fp1ProofReciprocalRate",c="fp1ProofTrigWheel",d="fp1ProofProductSlope",e="fp1ProofEvenOrder";
const start=(...v:number[])=>[...v,0];

section("Count successive differentiations",undefined,10,[1,2,4],
  "Write ~f^{(n)}(x)~ for the nth derivative, with ~f^{(0)}=f~. The superscript counts differentiations. Make a conjecture from the first few derivatives, then assume an identity valid for every x in the domain so that you can differentiate both sides.",
  ["One chain factor per step","Take ~f(x)=e^{3x}~. The first three derivatives have coefficients 3, 9 and 27. Claim ~f^{(n)}(x)=3^n e^{3x}~. At zero order this gives f. If true for an arbitrary non-negative integer k, differentiating once gives ~3^k(3e^{3x})=3^{k+1}e^{3x}~. Hence the claim holds for every non-negative integer n."]);
ask("Identify the starting function","For ~f(x)=e^{3x}~, what is ~f^{(0)}(0)~?",
  a,start(0,0),1,"Distinguish order zero from the value of x.",
  "Order zero leaves the original function in place.",
  "At zero the value is ~e^0=1~.");
ask("Compute one more coefficient","Given ~f''(x)=9e^{3x}~, find c in ~f'''(x)=ce^{3x}~.",
  a,start(2,0),27,"Differentiate the exponential as a composite function.",
  "The inner derivative is three, so ~f'''(x)=9(3)e^{3x}~.",
  "The coefficient is 27.");
ask("Keep the sign of the rate","Let ~g(x)=e^{-2x}~. Evaluate ~g^{(3)}(0)~.",
  a,start(3,1),-8,"Each differentiation contributes a negative factor.",
  "The first three coefficients are ~-2,4,-8~.",
  "At zero the exponential equals one, giving ~-8~.");
ask("Make a general step","For ~g(x)=e^{-2x}~, assume ~g^{(k)}(x)=(-2)^k e^{-2x}~ for all x. Find the ratio ~g^{(k+1)}(x)/g^{(k)}(x)~.",
  a,start(5,1),-2,"Treat k as fixed when differentiating.",
  "The next derivative is ~(-2)^k(-2)e^{-2x}~.",
  "Cancellation is valid because the denominator never vanishes. The ratio is ~-2~.");
ask("Test the hypothesis","Which assumption allows differentiation with respect to x in an induction proof about a smooth function on the real line?",
  a,start(4,0),"An identity in x for an arbitrary fixed order k","Ask what the derivative uses near each point.",
  "Two functions may agree at one point and have different slopes there. For example, x and twice x agree at zero.",
  "We need the identity in x at the chosen order before differentiating both sides.",["Equality at x equal to zero only","Equality at two sample inputs","An identity in x for an arbitrary fixed order k","The derivatives agree for the first four orders at zero"]);

section("Reveal a factorial",undefined,10,[6,7,9,10],
  "A negative exponent drops by one at each differentiation. For ~f(x)=(1+2x)^{-1}~, the successive multipliers are ~-2,-4,-6,\\ldots~. Write the product as a power times a factorial. Here ~0!=1~ and ~x\\ne-\\tfrac12~.",
  ["Prove the reciprocal formula","Claim ~f^{(n)}(x)=(-2)^n n!(1+2x)^{-n-1}~. At zero order it gives f. Assume the identity at an arbitrary non-negative k. Differentiation changes the exponent to ~-k-2~ and contributes ~-2(k+1)~. Since ~(k+1)k!=(k+1)!~, the coefficient becomes ~(-2)^{k+1}(k+1)!~. This proves the next case and hence all cases."]);
ask("Separate two sources of growth","For ~f(x)=(1+2x)^{-1}~, differentiate twice and give ~f''(0)~.",
  b,start(2,1),8,"Use the inner slope on both differentiations.",
  "The first derivative is ~-2(1+2x)^{-2}~. The second is ~(-2)(-2)(2)(1+2x)^{-3}~.",
  "At zero this gives eight.");
ask("Update the exponent","Write the third derivative of ~f(x)=(1+2x)^{-1}~ as ~c(1+2x)^p~. Find p.",
  b,start(3,1),-4,"Track only the exponent.",
  "It starts at ~-1~ and falls by one three times.",
  "Thus ~p=-1-3=-4~.");
ask("Find the next multiplier","A fourth derivative is ~384(1+2x)^{-5}~. What number multiplies 384 to form the new coefficient on differentiating once more?",
  b,start(4,1),-10,"Use the current exponent and the inner derivative.",
  "The power rule contributes ~-5~. The chain rule contributes 2.",
  "The multiplier is ~(-5)(2)=-10~.");
ask("Evaluate away from zero","For ~h(x)=(1+x)^{-1}~, use ~h^{(n)}(x)=(-1)^n n!(1+x)^{-n-1}~ to find ~h^{(3)}(1)~ as a fraction.",
  b,start(3,0),"-3/8","Substitute into both the coefficient and the power.",
  "The coefficient is ~-6~ and the power at one is ~2^{-4}=1/16~.",
  "Their product is ~-6/16=-3/8~.");
ask("Respect the domain","Which x must be excluded when proving a formula for every derivative of ~1/(1+2x)~?",
  b,start(5,1),"-1/2","Locate the zero of the denominator.",
  "Solve ~1+2x=0~.",
  "This gives ~x=-1/2~, where even the starting function is undefined.");

section("Turn through a trigonometric cycle",undefined,11,[11,12,14,15],
  "For angles in radians, differentiating ~\\sin(2x+b)~ gives ~2\\cos(2x+b)=2\\sin(2x+b+\\pi/2)~. Each new derivative advances the angle by a quarter turn. Record the factor of two separately from the sign.",
  ["Generate a phase formula","Let ~s(x)=\\sin(2x)~. Claim ~s^{(n)}(x)=2^n\\sin(2x+n\\pi/2)~. It holds at zero order. Assuming it for any non-negative k, differentiate to get ~2^{k+1}\\cos(2x+k\\pi/2)~. Replacing cosine by sine with an additional quarter turn gives the claim for ~k+1~, completing the induction."]);
ask("Read the first turn","For ~s(x)=\\sin(2x)~, calculate ~s'(0)~.",
  c,start(1,0),2,"Start at sine and advance one quarter turn.",
  "The first derivative is ~2\\cos(2x)~.",
  "At zero the cosine equals one, so the value is two.");
ask("Choose the sign on turn three","For ~s(x)=\\sin(2x)~, write ~s^{(3)}(x)=c\\cos(2x)~. Find c.",
  c,start(3,0),-8,"Follow both the sign and the doubling.",
  "The second derivative is ~-4\\sin(2x)~.",
  "Differentiating again gives ~-8\\cos(2x)~, so ~c=-8~.");
ask("Return to the starting function","For ~s(x)=\\sin(2x)~, find the positive constant c for which ~s^{(4)}(x)=cs(x)~ for all x.",
  c,start(4,0),16,"Four quarter turns make one full turn.",
  "The angle increases by ~2\\pi~, restoring the original sine.",
  "The four factors of two give ~c=2^4=16~.");
ask("Change the starting point","For ~u(x)=\\cos(2x)~, evaluate ~u^{(6)}(0)~.",
  c,start(6,1),-64,"Six turns are a full cycle and two more turns.",
  "Starting with cosine, two extra turns give negative cosine. The multiplier is ~2^6~.",
  "The value is ~-64\\cos 0=-64~.");
ask("Recognise a high order","Given ~s^{(n)}(x)=2^n\\sin(2x+n\\pi/2)~, which function remains after dividing the 127th derivative by ~2^{127}~?",
  c,start(7,0),"Negative cosine of twice x","Reduce the shift modulo a full turn.",
  "Since ~127=4(31)+3~, three quarter turns remain.",
  "The third turn from sine gives negative cosine.",["Sine of twice x","Cosine of twice x","Negative sine of twice x","Negative cosine of twice x"]);

section("Keep both product terms",undefined,10,[16,17,19],
  "For ~p(x)=(2x+1)e^x~, the first two derivatives are ~(2x+3)e^x~ and ~(2x+5)e^x~. The constant increases by two each time. Explain what forces that increase before trying to prove it.",
  ["A growing constant beside x","Claim ~p^{(n)}(x)=(2x+1+2n)e^x~. The case ~n=0~ is the given function. Assume this expression for an arbitrary non-negative k. The product rule yields ~2e^x+(2x+1+2k)e^x=(2x+1+2(k+1))e^x~. This establishes the next identity for all x and completes the induction."]);
ask("Find the first extra term","For ~p(x)=(2x+1)e^x~, find ~p'(0)~.",
  d,start(1,0),3,"Differentiate each factor in turn.",
  "The derivative is ~2e^x+(2x+1)e^x~.",
  "At zero the two terms give ~2+1=3~.");
ask("Identify the pattern","For ~p(x)=(2x+1)e^x~, write ~p^{(4)}(x)=(2x+c)e^x~. Find c.",
  d,start(4,0),9,"The constant starts at one and gains two per derivative.",
  "After four differentiations the constant is ~1+2(4)~.",
  "Thus ~c=9~.");
ask("Quantify a missing term","A proposed rule gives ~p^{(n)}(0)=1~ for ~p(x)=(2x+1)e^x~. The correct value is ~1+2n~. At order five, find the correct value minus the proposed value.",
  d,start(5,1),10,"Use the same derivative order in both expressions.",
  "The correct value is ~1+2(5)=11~.",
  "The difference is ~11-1=10~. The proposed rule omits the differentiated linear factor.");
ask("Recover the derivative order","For ~p(x)=(2x+1)e^x~, suppose ~p^{(n)}(0)=17~ and ~p^{(n)}(x)=(2x+1+2n)e^x~. Find n.",
  d,start(6,0),8,"Evaluate the identity at zero.",
  "This gives ~1+2n=17~.",
  "Subtract one and divide by two to obtain ~n=8~.");
ask("Transfer the product rule","For ~q(x)=(5-3x)e^x~, suppose ~q^{(k)}(x)=(5-3x-3k)e^x~. Which term comes from differentiating the linear factor alone in the next step?",
  d,start(3,0),"Negative three times the exponential","Treat k as a constant.",
  "The derivative of ~5-3x-3k~ is ~-3~.",
  "Multiply it by the unchanged exponential to obtain ~-3e^x~.",["Five times the exponential","Negative three times the exponential","The entire kth derivative","Zero"]);

section("Match the jump in order",undefined,12,[21,22,24,26],
  "To prove a claim about ~f^{(2n)}~, the change in n from k to ~k+1~ requires two differentiations. To prove a claim about ~f^{(4n+1)}~ the jump is four, even though the starting order is one. Work out the starting order separately.",
  ["Even derivatives of cosine","For ~f(x)=\\cos x~, claim ~f^{(2n)}(x)=(-1)^n\\cos x~. At ~n=0~ this is f. If true for an arbitrary non-negative k, the next two derivatives are ~(-1)^{k+1}\\sin x~ and ~(-1)^{k+1}\\cos x~. Since ~2k+2=2(k+1)~, the latter is the required next case. Induction proves the formula."]);
ask("Count the next order","For the statement ~f^{(2n)}(x)=(-1)^n\\cos x~, take ~k=2~. Give the derivative orders in the hypothesis and in the next case, in order.",
  e,start(2,0),[4,6],"Evaluate twice the index in each case.",
  "The hypothesis uses ~2k=4~.",
  "The next case uses ~2(k+1)=6~.","ordered");
ask("Diagnose one differentiation","Starting with the fourth derivative of cosine, a student differentiates once. How many further differentiations are required to reach the next even derivative?",
  e,start(2,1),1,"Compare the resulting order with six.",
  "After one differentiation the order is five.",
  "One more differentiation gives order six.");
ask("Follow the even signs","For ~f(x)=\\cos x~, use ~f^{(2n)}(x)=(-1)^n\\cos x~ to find ~f^{(6)}(0)~.",
  e,start(3,0),-1,"Determine n from the order first.",
  "Here ~2n=6~, so ~n=3~.",
  "The value is ~(-1)^3\\cos 0=-1~.");
ask("Distinguish the base from the jump","A claim covers ~f^{(4n+1)}~ for all non-negative integers n. Give the starting derivative order and then the number of differentiations per step.",
  e,start(4,0),[1,4],"Evaluate the order at zero and then take a difference.",
  "At zero the order is one.",
  "The change ~4(k+1)+1-(4k+1)=4~ gives four differentiations.","ordered");
ask("Find the earliest required derivative","The proposed identity is about ~g^{(2n+3)}~ for integers ~n\\geq 1~. Which derivative order is needed for the base case?",
  e,start(5,0),5,"Use the smallest allowed index.",
  "Substitute one into ~2n+3~.",
  "The base is the fifth derivative since ~2(1)+3=5~.");
ask("Repair a step with the wrong index","A proof starts with ~f^{(2k)}(x)=(-1)^k\\cos x~ and derives ~f^{(2k+1)}(x)=(-1)^{k+1}\\sin x~. What should happen next to prove the even-order claim?",
  e,start(3,1),"Differentiate once more and identify the new even order","Identify the target derivative before changing the index.",
  "The target order is ~2k+2~ and the current order is ~2k+1~.",
  "One more differentiation gives ~(-1)^{k+1}\\cos x~, exactly the next case.",["Differentiate once more and identify the new even order","Replace the odd order by the next even order","Set x equal to zero and conclude","Start again with the second derivative as the hypothesis"]);
ask("Retain a chain factor in a pair","Let ~g(x)=\\cos(3x)~. Find c such that ~g^{(2n+2)}(x)=c g^{(2n)}(x)~ for every non-negative integer n.",
  e,start(1,0),-9,"Find the effect of differentiating twice.",
  "The first two derivatives are ~-3\\sin(3x)~ and ~-9\\cos(3x)~.",
  "Thus ~g''=-9g~. Differentiating this identity another ~2n~ times gives ~c=-9~.");

section("Audit an induction argument",undefined,7,[28,29,30],
  "State the domain, check the correct starting order and assume an identity for every x in that domain. Differentiate the correct number of times, collect the coefficients and identify the next order before writing the conclusion.",
  ["Transfer the idea to a new product","For ~r(x)=(3x-2)e^x~, conjecture ~r^{(n)}(x)=(3x-2+3n)e^x~. At ~n=0~ this is r. Assume the result for any non-negative k. Differentiation adds ~3e^x~ to the old expression, giving ~(3x-2+3(k+1))e^x~. This proves the claim for all non-negative integers."]);
ask("Exit · change the slope","For ~r(x)=(3x-2)e^x~, use ~r^{(n)}(x)=(3x-2+3n)e^x~ to find ~r^{(3)}(0)~.",
  d,start(3,0),7,"Evaluate the linear factor at zero.",
  "It becomes ~-2+3(3)=7~.",
  "The exponential equals one, so the value is seven.");
ask("Exit · restore the factorial","Find the coefficient of ~(1+2x)^{-5}~ in the fourth derivative of ~(1+2x)^{-1}~.",
  b,start(4,1),384,"The nth coefficient is ~(-2)^n n!~.",
  "At four the sign is positive and the two factors are ~2^4~ and ~4!~.",
  "The coefficient is ~16(24)=384~.");
ask("Exit · combine sign and order","For ~s(x)=\\sin(2x)~, evaluate ~s^{(5)}(0)~.",
  c,start(5,0),32,"Five quarter turns reduce to one.",
  "The fifth derivative is ~2^5\\cos(2x)~.",
  "At zero this gives ~32~.");

export const fp1InductionDerivativesDeck=assemble(advancedLessons.find(l=>l.id==="fp1InductionDerivatives")!,groups,cards,{model:a,seed:start(0,0)},{
  hook:"How can we predict a derivative of order 127 and still prove the prediction for every order?",
  objective:"Prove higher derivative formulas by induction and match the differentiation rules to the change of index.",
  success:"I can state a functional identity, keep the chain and product factors and choose the correct number of differentiations.",
  codes:"9231 Further Pure Mathematics 1 · 1.7 Proof by induction · Higher derivatives",
  homework:"For ~h(x)=(x+3)e^{2x}~, calculate the first three derivatives. Divide each by ~2^n e^{2x}~ to conjecture a formula for the nth derivative. Prove it by induction from order zero and use it to evaluate ~h^{(6)}(0)~.",
  examples,notes:[
    ["Order","The zero order gives the original function."],
    ["Identity","Assume equality for every input in the domain."],
    ["Chain rule","Include the inner derivative at each step."],
    ["Product rule","Differentiate each factor in turn and add the results."],
    ["Index","The change in derivative order determines the number of differentiations."]
  ]
});
