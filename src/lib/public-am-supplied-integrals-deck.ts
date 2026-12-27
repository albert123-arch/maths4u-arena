import {additionalLessons} from "./public-additional-lessons";
import type {AmSuppliedIntegralsModel} from "./public-am-supplied-integrals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmSuppliedIntegralsModel>();
const factor="amGivenScale",root="amRadicalEnds",product="amProductRemainder",proof="amProofCheck",evaluate="amEvalGiven";
const start=(...v:number[])=>[...v,0];

section("Differentiate the supplied function",undefined,11,[1,2,3,4],
  "A question may supply a function G as a clue. Differentiate it first. If ~G'(x)=kf(x)~ for a non-zero constant k, then ~F(x)=G(x)/k~ has the required derivative. For a definite integral on a continuous interval use ~[F(x)]_a^b~. A factor involving x cannot be pulled outside as a constant. All angles here are in radians.",
  ["A cube with a hidden factor","Given ~G(x)=(x^2+2)^3~, differentiation gives ~G'(x)=6x(x^2+2)^2~. To integrate ~3x(x^2+2)^2~ take half the change in G. From 0 to 1 the answer is ~(27-8)/2=19/2~."]);
ask("Scale a cube before subtracting","Given ~G(x)=(1+x^2)^3~, evaluate ~\\int_0^1 x(1+x^2)^2\\,\\mathrm dx~.",factor,start(3,1),"7/6",
  "Differentiate the outside cube and the inner expression.","We obtain ~G'(x)=3(1+x^2)^2(2x)~. This is six times the integrand, so use ~G(x)/6~.",
  "The change is ~[G(1)-G(0)]/6=(8-1)/6=7/6~.");
ask("Keep an exponential exact","Use ~G(x)=e^{x^2}~ to evaluate ~\\int_0^1 6xe^{x^2}\\,\\mathrm dx~. Give the integers a and b if the result is ~ae+b~.",factor,start(2,2),[3,-3],
  "The exponent has derivative ~2x~.","Differentiating gives ~2xe^{x^2}~. Multiplying by 3 matches the required integrand.",
  "The result is ~3[G(1)-G(0)]=3(e-1)=3e-3~.","ordered");
ask("Reverse a cosine derivative","Use ~G(x)=\\cos(x^2)~ to find ~\\int_0^{\\sqrt{\\pi/2}}4x\\sin(x^2)\\,\\mathrm dx~.",factor,start(4,3),2,
  "Check both the minus sign and the derivative of the angle.","Since ~G'(x)=-2x\\sin(x^2)~, use ~-2G(x)~. The final angle is ~\\pi/2~.",
  "Subtraction gives ~-2[\\cos(\\pi/2)-\\cos0]=-2(0-1)=2~.");
ask("Recognise a logarithmic rate","Given ~G(x)=\\ln(1+x^2)~, write ~\\int_0^1 x/(1+x^2)\\,\\mathrm dx~ as ~k\\ln2~. Find k.",factor,start(2,4),"1/2",
  "Compare the numerator with the derivative of the denominator.","The derivative is ~G'(x)=2x/(1+x^2)~. Hence a suitable antiderivative is ~G(x)/2~.",
  "The result is ~(\\ln2-\\ln1)/2=\\tfrac12\\ln2~. The argument stays positive throughout.");
ask("Return to a linear angle","With ~G(x)=\\sin(3x+1)~, which family has derivative ~-2\\cos(3x+1)~?",factor,start(2,5),"~-\\tfrac23G(x)+C~",
  "Write the derivative of G without changing its angle.","We have ~G'(x)=3\\cos(3x+1)~. To match −2 we must multiply G by ~-2/3~.",
  "Including the arbitrary constant gives ~-\\tfrac23G(x)+C~.",
  ["~-2G(x)+C~","~-\\tfrac23G(x)+C~","~\\tfrac23G(x)+C~"]);

section("Work back from a square root",undefined,10,[6,8,9],
  "For ~G(x)=\\sqrt{u(x)}~, use ~G'(x)=u'(x)/(2\\sqrt{u(x)})~ where ~u(x)>0~. Compare the complete numerator with the one in your question. The graph shows the scaled root whose derivative you need. Check that the denominator is defined and non-zero from start to finish.",
  ["A falling root","If ~G(x)=\\sqrt{100-x^2}~, then ~G'(x)=-x/\\sqrt{100-x^2}~. Integrate ~x/\\sqrt{100-x^2}~ from 0 to 6 using ~-G(x)~. The change is ~-8-(-10)=2~."]);
ask("Use a perfect square at the endpoint","Given ~G(x)=\\sqrt{9+x^2}~, evaluate ~\\int_0^4\\frac{x}{\\sqrt{9+x^2}}\\,\\mathrm dx~.",root,start(4,1),2,
  "The derivative of the inside cancels the factor of 2 in the denominator.","We have ~G'(x)=2x/(2\\sqrt{9+x^2})~. This is the integrand itself.",
  "The final root is ~\\sqrt{25}=5~ and the initial root is 3. Their difference is 2.");
ask("Scale both endpoint values","Use ~G(x)=\\sqrt{16+x^2}~ to calculate ~\\int_0^3\\frac{3x}{\\sqrt{16+x^2}}\\,\\mathrm dx~.",root,start(3,2),3,
  "The numerator is three times the one from the root derivative.","Differentiate G to get ~x/\\sqrt{16+x^2}~. The required function is ~3G~.",
  "The result is ~3(\\sqrt{25}-\\sqrt{16})=3(5-4)=3~.");
ask("Allow for the negative sign inside","Given ~G(x)=\\sqrt{25-x^2}~, find the multiplier A for which ~AG'(x)=x/\\sqrt{25-x^2}~. Then give the integral of this target from 0 to 4.",root,start(4,3),[-1,2],
  "A positive integrand on the interior should give a positive answer.","The inner derivative is ~-2x~, so ~G'(x)=-x/\\sqrt{25-x^2}~ and ~A=-1~.",
  "Use ~-G(4)+G(0)=-3+5=2~. The negative multiplier reverses the drop in the root.","ordered");
ask("Check the last input first","A student uses ~-\\sqrt{9-x^2}~ to evaluate ~\\int_0^3\\frac{x}{\\sqrt{9-x^2}}\\,\\mathrm dx~ by ordinary continuous endpoint substitution. Why is that step unjustified?",root,start(3,4),"The integrand is undefined at the endpoint 3.",
  "A root may have a value at a point where its derivative does not.","The proposed function has value 0 at 3. However, the denominator of the integrand is also 0 at that input.",
  "The ordinary continuous-interval rule does not apply directly. A separate limiting argument would be needed.",
  ["The derivative has the wrong sign.","The integrand is undefined at the endpoint 3.","The lower endpoint is excluded."]);
ask("Compare equal root heights","Use ~G(x)=\\sqrt{1+x^2}~ to evaluate ~\\int_{-2}^{2}\\frac{x}{\\sqrt{1+x^2}}\\,\\mathrm dx~.",root,start(2,5),0,
  "Check whether the denominator ever vanishes.","The quantity ~1+x^2~ stays positive. Differentiation gives ~G'(x)=x/\\sqrt{1+x^2}~.",
  "Both root heights are ~\\sqrt5~. Their difference is zero because the signed contributions cancel.");

section("Remove the extra product term",undefined,13,[11,12,13,14],
  "Differentiating a supplied product usually gives two terms. Suppose ~G'=f+h~ and you can find H with ~H'=h~. Then ~G-H~ differentiates to f. Evaluate the change in the product and subtract the change in H. A negative extra term needs particular care.",
  ["A polynomial demonstration","Take ~G(x)=x(x^2+1)~. Then ~G'=2x^2+(x^2+1)~. To isolate ~2x^2~, subtract ~H=x^3/3+x~. From 0 to 1 the product changes by 2 and H changes by ~4/3~, so the required integral is ~2/3~."]);
ask("Isolate an exponential product","Differentiate ~G(x)=xe^x~ and use it to find ~\\int_0^1 xe^x\\,\\mathrm dx~.",product,start(4,1),1,
  "The product derivative contains one extra exponential.","The product rule gives ~G'=xe^x+e^x~. Subtracting ~e^x~ from G produces a function with the required derivative.",
  "The product changes by e. The extra exponential changes by ~e-1~. Subtract to obtain ~e-(e-1)=1~.");
ask("Subtract the change in negative cosine","Using ~G(x)=x\\sin x~, express ~\\int_0^{\\pi/2} x\\cos x\\,\\mathrm dx~ as ~a\\pi+b~ with rational coefficients. Give a then b.",product,start(4,2),["1/2",-1],
  "The extra term after differentiating is sine.","The derivative is ~x\\cos x+\\sin x~. The product changes by ~\\pi/2~. An integral of the extra term is ~-\\cos x~.",
  "Its change is ~0-(-1)=1~. The required value is ~\\pi/2-1~.","ordered");
ask("Subtract a negative change","Given ~G(x)=-x\\cos x~, evaluate ~\\int_0^{\\pi/2}x\\sin x\\,\\mathrm dx~.",product,start(4,3),1,
  "Write down the sign of the extra cosine carefully.","The derivative is ~x\\sin x-\\cos x~. The change in G is zero. An integral of the extra term ~-\\cos x~ is ~-\\sin x~.",
  "The extra change is −1. Subtracting it gives ~0-(-1)=1~.");
ask("Recover an integral of a logarithm","Use ~G(x)=x\\ln x~ on the positive interval from 1 to e to find ~\\int_1^e\\ln x\\,\\mathrm dx~.",product,start(4,4),1,
  "The second product-rule term is ~x(1/x)~.","We get ~G'(x)=\\ln x+1~. Therefore ~G(x)-x~ has the desired derivative.",
  "At e this function is ~e-e=0~ and at 1 it is ~0-1=-1~. The integral is 1.");
ask("Reuse a verified result","You know that ~\\int_0^1 xe^x\\,\\mathrm dx=1~. Use ~G(x)=x^2 e^x~ to choose the value of ~\\int_0^1 x^2e^x\\,\\mathrm dx~.",product,start(4,5),"~e-2~",
  "The product rule creates twice the earlier integrand.","The product derivative is ~x^2e^x+2xe^x~. Its integral is the product change ~e-0=e~.",
  "Remove twice the known integral. The required answer is ~e-2~.",
  ["~e-1~","~e-2~","~e+2~"]);

section("Distinguish a match from an identity",undefined,9,[16,17,19],
  "If a candidate derivative differs from the target even once inside the interval, reject it. Agreement at one input is insufficient. Prove equality by differentiating and simplifying for every allowed x. If a factor depends on x, a constant multiplier cannot usually fix the error.",
  ["A misleading value at zero","The derivative of ~e^{2x^2}~ is ~4xe^{2x^2}~. It agrees with ~2xe^{2x^2}~ at zero only. Halving the proposed function fixes the derivative throughout the real line."]);
ask("Find a missing factor of x","A trial for ~\\int(1+x^2)^2\\,\\mathrm dx~ is ~\\tfrac16(1+x^2)^3+C~. Select every true statement.",proof,start(4,1,0),"The derivative matches at x = 1.|Expanding the integrand gives an alternative method.",
  "Test x = 0 as well as x = 1.","The derivative is ~x(1+x^2)^2~. It matches at 1 but equals 0 at zero, where the target is 1.",
  "Expand ~1+2x^2+x^4~. A valid family is ~x+\\tfrac23x^3+\\tfrac15x^5+C~. A constant multiplier cannot remove the unwanted factor x.",
  ["The derivative matches at x = 1.","A constant multiplier fixes the trial for all x.","Expanding the integrand gives an alternative method."]);
ask("Correct a factor hidden at zero","The proposed function ~G(x)=\\tfrac12\\sin(x^2)~ is meant to integrate ~2x\\cos(x^2)~. By what constant should G be multiplied?",proof,start(0,2,0),2,
  "The two readings at zero are both zero. Try a non-zero input.","Differentiation gives ~G'(x)=x\\cos(x^2)~. The target is exactly twice this derivative.",
  "Use multiplier 2. A full family is ~\\sin(x^2)+C~.");
ask("Repair a logarithm","For ~x/(1+x^2)~, a proposed integral is ~\\ln(1+x^2)+C~. What multiplier should appear before the logarithm?",proof,start(4,3,0),"1/2",
  "Differentiate the entire logarithm and compare numerators.","The inner derivative gives ~2x~, so the unscaled derivative is ~2x/(1+x^2)~.",
  "A multiplier of ~1/2~ gives the desired numerator. The argument is positive for every real input.");
ask("Compare opposite signs","For ~xe^{-x^2}~, a trial is ~\\tfrac12e^{-x^2}~. Which statement explains the correction?",proof,start(0,4,0),"The inner derivative is negative for positive x. Negate the trial.",
  "Compute the derivative of the exponent, including the minus sign.","The trial differentiates to ~-xe^{-x^2}~. For positive inputs this is negative, while the target is positive.",
  "Negating the trial gives the family ~-\\tfrac12e^{-x^2}+C~. Both derivatives vanish at zero, so testing only zero would hide the error.",
  ["Changing C repairs the derivative.","The inner derivative is negative for positive x. Negate the trial.","Squaring removes the negative sign in the exponent."]);
ask("Add a missing contribution","For gradient ~2x\\cos(x^2)+1~, let ~F(x)=\\sin(x^2)+ax+C~. Give a and then ~F'(0)~.",proof,start(0,5,0),[1,1],
  "An arbitrary constant cannot supply an extra derivative of 1.","Differentiation gives ~2x\\cos(x^2)+a~. Comparing the constant terms gives ~a=1~.",
  "At zero the trigonometric contribution vanishes, leaving ~F'(0)=1~.","ordered");

section("Use the exact endpoints",undefined,11,[21,22,23,25],
  "First verify the supplied function. Inspect the entire interval for breaks before subtracting. Then keep the two endpoint values exact. A square root in a limit can simplify an inside square. The slider uses numbered positions. Read the actual bounds in the integral.",
  ["A squared endpoint","Use ~G(x)=\\sin(x^2)~ for ~2x\\cos(x^2)~. From 0 to ~\\sqrt{\\pi/6}~, the final angle is ~\\pi/6~. The integral is ~\\sin(\\pi/6)-\\sin0=1/2~."]);
ask("Test both sides of a hidden gap","For ~\\int_{-2}^{2}\\frac{2x}{x^2-1}\\,\\mathrm dx~, someone uses ~G(x)=\\ln\\lvert x^2-1\\rvert~ and obtains zero. Which conclusion is justified?",evaluate,start(2,1,0),"There are two breaks, so ordinary subtraction is invalid.",
  "Check all roots of the denominator.","The derivative of G agrees with the integrand wherever the denominator is non-zero. Both −1 and 1 lie inside the interval.",
  "The two values at −2 and 2 agree, but the ordinary rule across the interval is invalid. Separate branches cannot be joined by this subtraction.",
  ["Equal endpoint values prove the integral is zero.","There are two breaks, so ordinary subtraction is invalid.","G has the opposite derivative at every negative input."]);
ask("Check the positive logarithm","Using ~G(x)=\\ln(1+x^2)~, evaluate ~\\int_0^3\\frac{2x}{1+x^2}\\,\\mathrm dx~ in the form ~\\ln n~. Give n.",evaluate,start(3,2,0),10,
  "The denominator is strictly positive.","Differentiating G produces the required numerator ~2x~. At zero the value is ~\\ln1=0~.",
  "At 3 the value is ~\\ln(1+9)=\\ln10~. Thus ~n=10~.");
ask("Reverse the angle bounds","Given ~G(x)=\\sin(x^2)~, evaluate the integral of ~2x\\cos(x^2)~ from ~\\sqrt{\\pi/2}~ to 0.",evaluate,start(0,3,0),-1,
  "Keep the ending value first even when the direction is reversed.","The derivative of G is the integrand. The starting value is ~\\sin(\\pi/2)=1~.",
  "The ending value is ~\\sin0=0~. The integral is ~0-1=-1~.");
ask("Evaluate the entire cube","Let ~G(x)=(1+x^2)^3~. Find the integral of ~6x(1+x^2)^2~ from 0 to 2.",evaluate,start(2,4,0),124,
  "Check the factor 6 before using the endpoints.","Differentiating gives ~3(1+x^2)^2(2x)~. Thus G already has the required derivative.",
  "Use ~G(2)-G(0)=5^3-1^3=124~. The lower value is 1.");
ask("Simplify a logarithm inside a root","Verify ~G(x)=e^{x^2}~ and evaluate ~\\int_0^{\\sqrt{\\ln3}}2xe^{x^2}\\,\\mathrm dx~.",evaluate,start(2,5,0),2,
  "Square the upper limit before applying the exponential.","We have ~G'(x)=2xe^{x^2}~. At the upper limit the value is ~e^{\\ln3}=3~.",
  "The starting value is ~e^0=1~. The difference is 2.");
ask("Subtract a negative reciprocal","Use ~G(x)=-1/(x+1)~ to find ~\\int_0^2 1/(x+1)^2\\,\\mathrm dx~.",evaluate,start(2,6,0),"2/3",
  "The excluded input is outside the interval.","Differentiating ~-(x+1)^{-1}~ gives the target. At the end G has value ~-1/3~ and at the start it has value −1.",
  "The integral is ~-1/3-(-1)=2/3~.");
ask("Stay within the tangent branch","Given ~G(x)=\\tan(x^2)~, find ~\\int_0^{\\sqrt{\\pi/4}}2x\\sec^2(x^2)\\,\\mathrm dx~.",evaluate,start(2,7,0),1,
  "Track the inner angle on this entire interval.","The chain rule gives the supplied derivative. The angle runs from 0 to ~\\pi/4~, so cosine never vanishes.",
  "The integral is ~\\tan(\\pi/4)-\\tan0=1~.");

section("Exit check",undefined,6,[28,29,30],
  "Write down the derivative, identify the exact multiplier or extra term and check the interval. Use the verified function at both endpoints, preserving their order.",
  ["A final multiplier","For ~G(x)=(2+x^2)^2~, ~G'(x)=4x(2+x^2)~. Hence the integral of ~x(2+x^2)~ from 0 to 1 is ~(9-4)/4=5/4~."]);
ask("Recover a fourth power","For ~G(x)=(1-x^2)^4~, give the multiplier A such that ~AG'(x)=4x(1-x^2)^3~. Then give the integral of the target from 0 to 1.",factor,start(4,6),["-1/2","1/2"],
  "The inner derivative is ~-2x~.","Differentiation gives ~G'(x)=-8x(1-x^2)^3~. Thus ~A=4/(-8)=-1/2~.",
  "The integral is ~-\\tfrac12[G(1)-G(0)]=-\\tfrac12(0-1)=1/2~.","ordered");
ask("Take a root back down the interval","Using ~G(x)=\\sqrt{25-x^2}~, evaluate ~\\int_4^3\\frac{2x}{\\sqrt{25-x^2}}\\,\\mathrm dx~.",root,start(3,6),-2,
  "Both limits are below 5. Check which one is the start.","Use ~-2G(x)~ because ~G'(x)=-x/\\sqrt{25-x^2}~. The starting root is 3 and the ending root is 4.",
  "The change in the scaled root is ~-2(4-3)=-2~. The sign agrees with going backwards.");
ask("Check a final rational function","Given ~G(x)=-2/(1+x^2)~, calculate ~\\int_0^1\\frac{4x}{(1+x^2)^2}\\,\\mathrm dx~.",evaluate,start(1,8,0),1,
  "Rewrite the given function using the exponent −1.","The derivative of ~-2(1+x^2)^{-1}~ is ~(-2)(-1)(2x)(1+x^2)^{-2}~. Every denominator is positive.",
  "Substitute the endpoints. We get ~G(1)-G(0)=-1-(-2)=1~.");

export const amSuppliedIntegralsDeck=assemble(additionalLessons[111],groups,cards,{model:factor,seed:start(3,1)},{
  hook:"A function is printed beside an unfamiliar integral. How can its derivative reveal the exact answer?",
  objective:"Use a supplied function to recover an integral by matching a multiplier or removing an extra term, then evaluate it on a valid interval.",
  success:"I can justify the complete identity by differentiation, reject a misleading match at one point and use exact endpoint values.",
  codes:"0606 · 14.13 · Recognising antiderivatives",
  homework:"Use ~G(x)=(x^2+3)^2~ to integrate ~x(x^2+3)~ from 0 to 1. Use ~G(x)=\\sqrt{36-x^2}~ for the integral of ~x/\\sqrt{36-x^2}~ from 0 to 3. Differentiate ~G(x)=x\\sin x~ to evaluate the integral of ~x\\cos x~ from 0 to ~\\pi~.",
  examples,notes:[
    ["Evidence","Differentiate the suggested function before using it."],
    ["Multiplier","Adjust a constant factor in the entire derivative."],
    ["Extra term","Subtract an antiderivative of any unwanted term."],
    ["Identity","Agreement at one point cannot justify a complete formula."],
    ["Bounds","Inspect the interval and subtract the starting value from the ending value."]
  ]
});
