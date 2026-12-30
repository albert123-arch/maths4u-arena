import {advancedLessons} from "./public-advanced-lessons";
import type {FP2HyperbolicIntegrationModel} from "./public-fp2-hyperbolic-integration-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2HyperbolicIntegrationModel>();
const a="fp2HyperbolicIntegrationChange",b="fp2HyperbolicIntegrationOdd",c="fp2HyperbolicIntegrationSquare",d="fp2HyperbolicIntegrationLog",e="fp2HyperbolicIntegrationIdentity";
const start=(...v:number[])=>[...v,0];

section("Reverse the inner rate",undefined,10,[1,2,4],
  "Recall ~(\\sinh x)'=\\cosh x~ and ~(\\cosh x)'=\\sinh x~. For a linear argument ~ax+b~ with ~a\\ne0~, divide by a when integrating. Add a constant to an indefinite integral. Verify the result by differentiating the entire expression.",
  ["A negative inner rate","For ~\\int 6\\sinh(1-3x)\\,dx~, differentiation of ~\\cosh(1-3x)~ supplies ~-3\\sinh(1-3x)~. Multiply by ~-2~ to obtain ~-2\\cosh(1-3x)+C~."]);
ask("Choose a primitive","Which function has derivative ~\\cosh x~ for all real x?",
  a,start(2,0),"~\\sinh x~","Differentiate the candidates from their exponential forms.",
  "The derivative of ~(e^x-e^{-x})/2~ is ~(e^x+e^{-x})/2~.",
  "Thus ~\\sinh x~ is a primitive of ~\\cosh x~.",["~-\\sinh x~","~\\sinh x~","~\\cosh x~","~\\tanh x~"]);
ask("Match a coefficient","Write ~\\int 7\\cosh(2x)\\,dx=k\\sinh(2x)+C~. Determine k.",
  a,start(4,1),"7/2","Differentiate the proposed right side.",
  "We obtain ~2k\\cosh(2x)~.",
  "Matching requires ~2k=7~, hence ~k=7/2~.");
ask("An argument running backwards","Find k if ~\\int 5\\sinh(4-2x)\\,dx=k\\cosh(4-2x)+C~.",
  a,start(1,1),"-5/2","Check the sign of the inner derivative.",
  "The derivative of the proposed primitive is ~-2k\\sinh(4-2x)~.",
  "Therefore ~-2k=5~ and ~k=-5/2~.");
ask("Recover a curve","A curve has ~dy/dx=3\\sinh(3x)~ and passes through ~(0,4)~. Find y when ~x=(\\ln2)/3~.",
  a,start(3,0),"17/4","Determine the constant before evaluating.",
  "Integration gives ~y=\\cosh(3x)+C~. At zero ~4=1+C~, so ~C=3~.",
  "At the given input ~\\cosh(\\ln2)=5/4~. The ordinate is ~5/4+3=17/4~.");
ask("An exact upper limit","Evaluate ~\\int_0^{\\ln2}\\cosh(2x)\\,dx~.",
  a,start(5,1),"15/16","Double the argument inside the antiderivative.",
  "A primitive is ~\\sinh(2x)/2~. The lower contribution is zero.",
  "At the upper end ~\\sinh(\\ln4)/2=(4-1/4)/4=15/16~.");

section("Signed area and endpoint values",undefined,10,[6,7,9,10],
  "A definite integral of f from a to b is ~F(b)-F(a)~ when ~F'=f~ throughout the interval. A region below the axis contributes negatively. For total geometric area, split at every crossing and add positive magnitudes.",
  ["One curve, two quantities","On ~[-\\ln2,\\ln2]~, ~\\sinh x~ is odd. Its integral is zero. The right-hand area is ~\\cosh(\\ln2)-1=1/4~, so the total area is ~1/2~."]);
ask("An odd cancellation","Calculate ~\\int_{-\\ln3}^{\\ln3}5\\sinh x\\,dx~.",
  b,start(4,0),0,"Check the symmetry of the bounds and function.",
  "The primitive is ~5\\cosh x~, an even function.",
  "Its endpoint values agree, so the signed integral is zero.");
ask("An even contribution","Evaluate ~\\int_{-\\ln3}^{\\ln3}\\cosh x\\,dx~.",
  b,start(4,1),"8/3","Use the odd primitive or double a half interval.",
  "This integral is ~2\\sinh(\\ln3)~.",
  "It equals ~3-1/3=8/3~.");
ask("Only the negative side","Calculate ~\\int_{-\\ln2}^0\\sinh x\\,dx~.",
  b,start(0,0),"-1/4","Predict the sign before calculating.",
  "The integrand is negative inside the interval. Its primitive is ~\\cosh x~.",
  "The difference is ~1-5/4=-1/4~.");
ask("Total area across a crossing","Find the total area between ~y=\\sinh x~ and the x-axis from ~x=-\\ln2~ to ~x=\\ln3~.",
  b,start(3,0),"11/12","Use zero as the split point.",
  "The area on the left is ~5/4-1=1/4~. On the right it is ~5/3-1=2/3~.",
  "Add the two magnitudes to obtain ~11/12~.");
ask("Use an exponential identity","Evaluate ~\\int_0^{\\ln5}(\\cosh x-\\sinh x)\\,dx~.",
  b,start(2,1),"4/5","Simplify the difference before integrating.",
  "The difference is ~e^{-x}~, whose primitive is ~-e^{-x}~.",
  "The result is ~-1/5+1=4/5~.");

section("Integrate reciprocal functions",undefined,11,[11,12,14,15],
  "The derivative of ~\\tanh x~ is ~\\operatorname{sech}^2x~, while that of ~\\coth x~ is ~-\\operatorname{cosech}^2x~. Also ~(\\operatorname{sech}x)'=-\\operatorname{sech}x\\tanh x~ and ~(\\operatorname{cosech}x)'=-\\operatorname{cosech}x\\coth x~. Check the domain for poles.",
  ["A sign that matters","For ~\\int_{\\ln2}^{\\ln3}\\operatorname{cosech}^2x\\,dx~, the primitive is ~-\\coth x~. Thus the answer is ~\\coth(\\ln2)-\\coth(\\ln3)=5/3-5/4=5/12~, positive as the integrand requires."]);
ask("A bounded change","Evaluate ~\\int_0^{\\ln2}\\operatorname{sech}^2x\\,dx~.",
  c,start(2,0),"3/5","Reverse the derivative of hyperbolic tangent.",
  "The difference is ~\\tanh(\\ln2)-\\tanh0~.",
  "At ~\\ln2~ the ratio is ~(3/4)/(5/4)=3/5~, and the lower value is zero.");
ask("Combine two negative signs","Find k in ~\\int 4\\operatorname{cosech}^2(1-3x)\\,dx=k\\coth(1-3x)+C~ on ~x<1/3~.",
  c,start(4,1),"4/3","Account for the outer sign and the negative inner rate.",
  "Differentiating gives ~k(-1)(-3)\\operatorname{cosech}^2(1-3x)~.",
  "Thus ~3k=4~, so ~k=4/3~.");
ask("Recognise a derivative product","Calculate ~\\int_0^{\\ln3}\\operatorname{sech}x\\tanh x\\,dx~.",
  c,start(3,0),"2/5","Use the negative of a reciprocal as the primitive.",
  "This gives ~[-\\operatorname{sech}x]_0^{\\ln3}~.",
  "Since ~\\cosh(\\ln3)=5/3~, the value is ~1-3/5=2/5~.");
ask("The other reciprocal product","Calculate ~\\int_{\\ln2}^{\\ln3}\\operatorname{cosech}x\\coth x\\,dx~.",
  c,start(5,1),"7/12","Differentiate the reciprocal of hyperbolic sine.",
  "We obtain the primitive ~-\\operatorname{cosech}x~.",
  "The definite integral is ~4/3-3/4=7/12~.");
ask("Check the whole interval","Why can we not use a single endpoint subtraction for ~\\int_{-1}^{1}\\operatorname{cosech}^2x\\,dx~?",
  c,start(6,1),"There is a pole inside the interval","Inspect the reciprocal denominator.",
  "At zero ~\\sinh0=0~, so the integrand is singular inside the interval.",
  "The primitive ~-\\coth x~ is valid on each side separately. Each positive area diverges as its inner bound approaches zero.",["The function is odd","There is no primitive on either side","There is a pole inside the interval","Both endpoints are poles"]);

section("Recognise a logarithmic derivative",undefined,10,[16,17,19],
  "On an interval where ~g(x)\\ne0~, a primitive of ~g'(x)/g(x)~ is ~\\ln\\lvert g(x)\\rvert~. For ~\\tanh x~ use ~g=\\cosh x>0~. For ~\\coth x~ use ~g=\\sinh x~ and retain the modulus unless its sign is known.",
  ["Combine the logarithms","On ~[\\ln2,\\ln3]~, ~\\int\\tanh x\\,dx=\\ln(\\cosh x)+C~. The definite value is ~\\ln(5/3)-\\ln(5/4)=\\ln(4/3)~."]);
ask("Find a logarithmic primitive","Which expression has derivative ~\\tanh x~ for every real x?",
  d,start(2,0),"~\\ln(\\cosh x)~","Look for a denominator with derivative equal to the numerator.",
  "Write ~\\tanh x=\\sinh x/\\cosh x~.",
  "The denominator is positive, so ~\\ln(\\cosh x)~ is a primitive on the whole line.",["~\\ln\\lvert\\sinh x\\rvert~","~\\ln(\\cosh x)~","~\\cosh x~","~-\\ln(\\cosh x)~"]);
ask("A positive logarithm argument","If ~\\int_{\\ln2}^{\\ln3}\\coth x\\,dx=\\ln k~, find k.",
  d,start(3,1),"16/9","Use the ratio of positive hyperbolic sine values.",
  "The integral is ~\\ln(\\sinh(\\ln3)/\\sinh(\\ln2))~.",
  "The argument is ~(4/3)/(3/4)=16/9~.");
ask("Work on the negative branch","If ~\\int_{-\\ln3}^{-\\ln2}\\coth x\\,dx=\\ln k~, find k.",
  d,start(4,1),"9/16","Keep the modulus until both endpoint magnitudes are known.",
  "The primitive is ~\\ln\\lvert\\sinh x\\rvert~. The upper magnitude is ~3/4~, the lower ~4/3~.",
  "Their ratio is ~9/16~. Its logarithm is negative as expected.");
ask("Shift the denominator","Find k if ~\\int_0^{\\ln2}\\frac{\\sinh x}{2+\\cosh x}\\,dx=\\ln k~.",
  d,start(5,0),"13/12","Recognise a derivative over its original function.",
  "A primitive is ~\\ln(2+\\cosh x)~.",
  "The ratio of the endpoint arguments is ~(2+5/4)/(2+1)=13/12~.");
ask("Inner and outer factors","Find k in ~\\int 6\\tanh(4x+1)\\,dx=k\\ln(\\cosh(4x+1))+C~.",
  d,start(6,0),"3/2","Differentiate the logarithm with its full argument.",
  "The right side has derivative ~4k\\tanh(4x+1)~.",
  "Thus ~k=6/4=3/2~.");

section("Use an identity before integrating",undefined,12,[21,22,24,26],
  "From ~\\cosh(2x)=\\cosh^2x+\\sinh^2x~ and ~\\cosh^2x-\\sinh^2x=1~, obtain ~\\cosh^2x=(\\cosh(2x)+1)/2~ and ~\\sinh^2x=(\\cosh(2x)-1)/2~. A remaining odd power can instead supply the differential for a substitution.",
  ["A constant contribution","Integrate ~\\sinh^2x~ to obtain ~\\sinh(2x)/4-x/2+C~. At ~x=\\ln2~, ~\\sinh(2x)=15/8~, so the integral from zero is ~15/32-(\\ln2)/2~."]);
ask("Identify the constant term","Find k in ~2\\sinh^2x=\\cosh(2x)+k~.",
  e,start(2,0),-1,"Subtract the fundamental identity from the double-angle identity.",
  "The difference ~\\cosh(2x)-1~ cancels the squared cosine terms.",
  "The remainder is ~2\\sinh^2x~, so ~k=-1~.");
ask("Integrate a scaled square","A primitive of ~\\cosh^2(3x)~ is ~x/2+k\\sinh(6x)~. Find k.",
  e,start(4,1),"1/12","Convert to a double angle and then divide by the new rate.",
  "The integrand is ~(1+\\cosh(6x))/2~.",
  "A primitive is ~x/2+\\sinh(6x)/12~, giving ~k=1/12~.");
ask("Compare two accumulated areas","Evaluate ~\\int_0^{3/2}\\cosh^2x\\,dx-\\int_0^{3/2}\\sinh^2x\\,dx~.",
  e,start(6,1),"3/2","Subtract inside the integral.",
  "The pointwise difference is exactly 1.",
  "Its integral is the interval length ~3/2~.");
ask("Keep an exact logarithm","Write ~\\int_0^{\\ln3}\\sinh^2x\\,dx=A+B\\ln3~ as obtained from the double-angle identity. Give the rational values ~A,B~ in order.",
  e,start(3,0),["10/9","-1/2"],"Evaluate ~\\sinh(2\\ln3)~ in exponential form.",
  "The primitive is ~\\sinh(2x)/4-x/2~. At the upper limit ~\\sinh(\\ln9)=(9-1/9)/2=40/9~.",
  "The lower contribution is zero, giving ~10/9-(\\ln3)/2~.","ordered");
ask("Pair a derivative with a power","Find ~\\int_0^{\\ln2}\\sinh^2x\\cosh x\\,dx~.",
  e,start(4,1),"9/64","Use ~u=\\sinh x~.",
  "The new limits are 0 and ~3/4~ and the integral becomes ~\\int_0^{3/4}u^2\\,du~.",
  "It equals ~(3/4)^3/3=9/64~.");
ask("An odd hyperbolic power","Evaluate ~\\int_0^{\\ln2}\\sinh^3x\\,dx~.",
  e,start(5,0),"13/192","Save one factor of hyperbolic sine for the differential.",
  "Use ~u=\\cosh x~. The integrand becomes ~u^2-1~ with bounds 1 and ~5/4~.",
  "The value is ~[u^3/3-u]_1^{5/4}=13/192~.");
ask("Subtract a reciprocal square","Find rational k in ~\\int_0^{\\ln3}\\tanh^2x\\,dx=\\ln3+k~.",
  e,start(2,1),"-4/5","Express the square using hyperbolic secant.",
  "Since ~\\tanh^2x=1-\\operatorname{sech}^2x~, a primitive is ~x-\\tanh x~.",
  "At ~\\ln3~ the ratio is ~4/5~. The lower value is zero, so ~k=-4/5~.");

section("Exit check",undefined,7,[28,29,30],
  "Select a derivative, a logarithmic quotient or an identity. Keep exact endpoints and confirm the sign by inspecting the integrand.",
  ["A different product","Since ~2\\sinh x\\cosh x=\\sinh(2x)~, a primitive of ~\\sinh x\\cosh x~ is ~\\cosh(2x)/4~. Another is ~\\sinh^2x/2~. They differ by the constant ~1/4~."]);
ask("Exit · a scaled interval","Evaluate ~\\int_0^{(\\ln3)/2}4\\sinh(2x)\\,dx~.",
  a,start(3,0),"4/3","Use the coefficient after reversing the inner rate.",
  "A primitive is ~2\\cosh(2x)~.",
  "The value is ~2(5/3-1)=4/3~.");
ask("Exit · a ratio of endpoint values","If ~\\int_0^{(\\ln3)/2}2\\tanh(2x)\\,dx=\\ln k~, give k.",
  d,start(3,0),"5/3","The numerator includes the full inner rate.",
  "The primitive is ~\\ln(\\cosh(2x))~.",
  "The upper argument is ~5/3~ and the lower is 1, giving ~k=5/3~.");
ask("Exit · a combined integrand","Calculate ~\\int_0^{\\ln2}(2\\cosh^2x-1)\\,dx~.",
  e,start(4,1),"15/16","Use the double-angle identity first.",
  "The integrand equals ~\\cosh(2x)~.",
  "The result is ~[\\sinh(2x)/2]_0^{\\ln2}=15/16~.");

export const fp2HyperbolicIntegrationDeck=assemble(advancedLessons.find(l=>l.id==="fp2HyperbolicIntegration")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Two positive-looking endpoint calculations give opposite signs. How can a graph tell us which result is possible?",
  objective:"Select an efficient hyperbolic antiderivative, justify its domain and evaluate definite integrals exactly.",
  success:"I can check a primitive by differentiation and distinguish signed area from total area.",
  codes:"9231 Further Pure Mathematics 2 · 2.4 Integration · Hyperbolic functions",
  homework:"Find a primitive of ~7\\operatorname{sech}^2(2-5x)~. Express the integral of ~\\coth x~ from ~\\ln3~ to ~\\ln5~ as one logarithm. Evaluate the integral of ~\\cosh^2x~ from zero to ~\\ln2~.",
  examples,notes:[
    ["Linear input","Divide by the nonzero inner rate."],
    ["Squares","The primitives of ~\\operatorname{sech}^2x~ and ~\\operatorname{cosech}^2x~ are ~\\tanh x~ and ~-\\coth x~."],
    ["Logarithm","Use ~\\ln\\lvert g(x)\\rvert~ for ~g'(x)/g(x)~ on intervals without zeros of g."],
    ["Identity","Check the sign of the constant when replacing hyperbolic squares."],
    ["Limits","Subtract the lower primitive value and split geometric area at crossings."]
  ]
});
