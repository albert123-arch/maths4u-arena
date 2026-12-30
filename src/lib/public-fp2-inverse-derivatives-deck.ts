import {advancedLessons} from "./public-advanced-lessons";
import type {FP2InverseDerivativesModel} from "./public-fp2-inverse-derivatives-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2InverseDerivativesModel>();
const a="fp2SlopeCircle",b="fp2SlopePlus",c="fp2SlopeBranch",d="fp2SlopeStrip",e="fp2SlopeCancel";
const start=(...v:number[])=>[...v,0];

section("Differentiate a principal angle",undefined,10,[1,2,4],
  "Here the superscript ~-1~ denotes an inverse function. Measure angles in radians. For ~y=\\sin^{-1}x~, ~\\sin y=x~ and ~-\\pi/2\\le y\\le\\pi/2~. Thus ~\\cos y\\,y'=1~ and ~y'=1/\\sqrt{1-x^2}~ for ~-1<x<1~. The positive square root follows from the chosen angle range.",
  ["The decreasing inverse","For ~y=\\cos^{-1}x~, ~0\\le y\\le\\pi~. Differentiating ~\\cos y=x~ gives ~-\\sin y\\,y'=1~. As ~\\sin y>0~ in the interior, ~y'=-1/\\sqrt{1-x^2}~. At ~x=3/5~ this gives ~-5/4~."]);
ask("Choose the branch","Why is ~\\cos y~ positive for ~y=\\sin^{-1}x~ and ~-1<x<1~?",
  a,start(0,0),"The angle lies strictly between minus and plus half pi","State the principal angle interval.",
  "The inverse sine returns an angle in ~[-\\pi/2,\\pi/2]~.",
  "The specified inputs exclude both endpoints. Cosine is positive throughout the remaining interval.",["The input x is positive","The angle lies strictly between minus and plus half pi","Cosine is positive everywhere","The angle is always acute"]);
ask("At a negative argument","Find the gradient of ~y=\\sin^{-1}x~ at ~x=-4/5~.",
  a,start(2,0),"5/3","Check the sign using the principal range.",
  "We have ~y'=1/\\sqrt{1-x^2}~.",
  "Substitute ~-4/5~ to get ~1/\\sqrt{9/25}=5/3~.");
ask("Same input with a different inverse","Evaluate the gradient of ~y=\\cos^{-1}x~ at ~x=-4/5~.",
  a,start(-2,1),"-5/3","The principal inverse cosine decreases.",
  "Since ~-\\sin y\\,y'=1~, the gradient is ~-1/\\sqrt{1-x^2}~.",
  "The denominator is ~3/5~, hence the gradient is ~-5/3~.");
ask("An endpoint is still a point","For ~y=\\sin^{-1}x~ at ~x=1~, which statement holds?",
  a,start(4,0),"The tangent is vertical","Consider x as a function of y.",
  "At ~y=\\pi/2~, ~x=\\sin y=1~ and ~dx/dy=\\cos y=0~.",
  "The curve has a vertical tangent at the endpoint and no finite derivative there.",["The gradient is zero","The point is outside the domain","The tangent is vertical","The gradient is one"]);
ask("Scale the argument","For ~y=\\cos^{-1}(3x-1)~, find ~y'~ at ~x=1/3~.",
  a,start(0,1),-3,"First find the inner value and the inner rate.",
  "The chain rule gives ~y'=-3/\\sqrt{1-(3x-1)^2}~.",
  "At this point the argument is zero, giving ~y'=-3~.");

section("Two denominators with a plus sign",undefined,10,[6,7,9,10],
  "From ~\\sinh y=x~ we get ~\\cosh y\\,y'=1~. Since ~\\cosh y=\\sqrt{1+x^2}~, the derivative of ~\\sinh^{-1}x~ is ~1/\\sqrt{1+x^2}~. Compare ~\\tan y=x~ on ~(-\\pi/2,\\pi/2)~. Here ~\\sec^2y=1+x^2~, giving ~y'=1/(1+x^2)~. Both derivatives exist for every real x.",
  ["A common input","At ~x=3/4~, ~1+x^2=25/16~. The slopes of inverse hyperbolic sine and inverse tangent are ~4/5~ and ~16/25~. The second is the square of the first."]);
ask("Recognise the radical","Which is the derivative of ~\\sinh^{-1}x~?",
  b,start(0,0),"~1/\\sqrt{1+x^2}~","Undo the inverse, then differentiate.",
  "For ~\\sinh y=x~ we get ~\\cosh y\\,y'=1~.",
  "The positive value ~\\cosh y=\\sqrt{1+x^2}~ gives the first expression.",["~1/\\sqrt{1+x^2}~","~1/(1+x^2)~","~1/\\sqrt{1-x^2}~","~\\cosh x~"]);
ask("Calculate a slope","Find the gradient of ~y=\\sinh^{-1}x~ at ~x=-5/12~.",
  b,start(-1,0),"12/13","Use a common denominator under the square root.",
  "Here ~1+x^2=169/144~.",
  "Taking the positive root and inverting gives ~12/13~.");
ask("A circular comparison","For ~y=\\tan^{-1}x~, find the slope at ~x=2~.",
  b,start(4,1),"1/5","Differentiate ~\\tan y=x~.",
  "We have ~(1+\\tan^2 y)y'=1~.",
  "At this input ~y'=1/(1+4)=1/5~.");
ask("Where do the gradients agree?","Give the only real x where ~\\sinh^{-1}x~ and ~\\tan^{-1}x~ have equal derivatives.",
  b,start(2,0),0,"Set the denominators equal and use positivity.",
  "Let ~w=\\sqrt{1+x^2}\\ge1~. Equality means ~w=w^2~.",
  "Hence ~w=1~ and ~x=0~.");
ask("A scaled argument","At ~x=3~, find the derivative of ~\\sinh^{-1}(x/4)~.",
  b,start(1,0),"1/5","Include the inner factor one quarter.",
  "The derivative is ~(1/4)/\\sqrt{1+x^2/16}=1/\\sqrt{16+x^2}~.",
  "At 3 this is ~1/\\sqrt{25}=1/5~.");

section("Choose the non-negative branch",undefined,11,[11,12,14,15],
  "For ~y=\\cosh^{-1}x~ choose ~y\\ge0~ and ~x\\ge1~. From ~\\cosh y=x~ we get ~\\sinh y\\,y'=1~. For ~x>1~ the output is positive, so ~\\sinh y=\\sqrt{x^2-1}~ and ~y'=1/\\sqrt{x^2-1}~.",
  ["Endpoint versus interior","For ~y=\\cosh^{-1}(2x)~ the domain is ~x\\ge1/2~. The derivative ~2/\\sqrt{4x^2-1}~ exists for ~x>1/2~ only. At ~x=5/8~ the denominator is ~3/4~, giving ~8/3~."]);
ask("Check the left endpoint","What is the domain of the finite derivative of ~\\cosh^{-1}x~?",
  c,start(0,0),"~x>1~","Intersect the original domain with the nonzero denominator condition.",
  "The inverse is defined for ~x\\ge1~.",
  "At 1 the denominator vanishes. The derivative exists only for ~x>1~.",["~x\\ge1~","~x<-1~ or ~x>1~","~x>1~","All real x"]);
ask("An exact branch value","Find ~y'~ for ~y=\\cosh^{-1}x~ at ~x=5/4~.",
  c,start(2,0),"4/3","Use the positive hyperbolic sine of the output.",
  "We have ~x^2-1=9/16~.",
  "The slope is ~1/\\sqrt{9/16}=4/3~.");
ask("Reject a tempting input","Can ~y=\\cosh^{-1}(2x)~ be differentiated at ~x=-1~ in the real domain?",
  c,start(1,1),"No because the inner value is outside the inverse domain","Test the original function first.",
  "At ~x=-1~ the argument is ~-2~.",
  "A real hyperbolic cosine is at least 1. The displayed function has no value there, even though ~4x^2-1>0~.",["Yes because the radical is positive","No because the inner value is outside the inverse domain","Yes because hyperbolic cosine is even","No because the derivative is zero"]);
ask("An inner reflection","Find the derivative of ~\\cosh^{-1}(3-2x)~ at ~x=2/3~.",
  c,start(2,1),"-3/2","Use the negative rate of the inner function.",
  "The inner value is ~5/3~, so the radical is ~\\sqrt{25/9-1}=4/3~.",
  "Multiplying its reciprocal by ~-2~ yields ~-3/2~.");
ask("Differentiate again","For ~y=\\cosh^{-1}x~, find ~y''~ at ~x=5/4~.",
  c,start(3,0),"-80/27","Differentiate a negative half power.",
  "We have ~y''=-x/(x^2-1)^{3/2}~.",
  "At this input the denominator is ~27/64~, so ~y''=-(5/4)(64/27)=-80/27~.");

section("Keep the argument inside the open interval",undefined,10,[16,17,19],
  "For ~y=\\tanh^{-1}u~ with ~-1<u<1~, differentiate ~\\tanh y=u~. Then ~\\operatorname{sech}^2y\\,y'=u'~ and ~1-\\tanh^2y=1-u^2~ gives ~y'=u'/(1-u^2)~.",
  ["Two moving boundaries","The function ~y=\\tanh^{-1}(2x-1)~ requires ~-1<2x-1<1~, so ~0<x<1~. Its derivative is ~2/[1-(2x-1)^2]=1/[2x(1-x)]~. The minimum gradient is 2 at ~x=1/2~."]);
ask("At the centre","Find the gradient of ~y=\\tanh^{-1}x~ at zero.",
  d,start(0,0),1,"Write the derivative using x alone.",
  "From ~\\tanh y=x~ we obtain ~(1-x^2)y'=1~.",
  "Substitution gives ~y'=1~.");
ask("Use a fraction","Evaluate the derivative of ~\\tanh^{-1}x~ when ~x=3/5~.",
  d,start(3,0),"25/16","Check the open interval first.",
  "Since ~3/5~ lies inside the interval, use ~1/(1-x^2)~.",
  "The denominator is ~16/25~, giving ~25/16~.");
ask("Same inner value at a different input","For ~y=\\tanh^{-1}(2x)~, calculate ~y'~ at ~x=3/10~.",
  d,start(3,1),"25/8","Keep the factor from differentiating twice x.",
  "The inner value is ~3/5~ and its derivative is 2.",
  "Thus ~y'=2/(1-9/25)=25/8~.");
ask("A shifted domain","Give the left and right endpoints in order of the open interval where ~\\tanh^{-1}(3x+2)~ is real.",
  d,start(-2,1),[-1,"-1/3"],"Solve a double inequality.",
  "We require ~-1<3x+2<1~. Subtracting 2 gives ~-3<3x<-1~.",
  "Divide by 3 to obtain ~-1<x<-1/3~. Neither endpoint belongs to the domain.","ordered");
ask("A second derivative with a sign","Evaluate ~y''~ for ~y=\\tanh^{-1}x~ at ~x=-1/2~.",
  d,start(2,0),"-16/9","Differentiate the reciprocal and keep the sign of x.",
  "The formula is ~y''=2x/(1-x^2)^2~.",
  "Here the numerator is ~-1~ and the denominator ~9/16~, giving ~-16/9~.");

section("Combine rules and identify cancellations",undefined,12,[21,22,24,26],
  "In a product with an inverse function, write both derivative terms before simplifying. A radical can contribute exactly the fraction that must cancel. Always state where the simplified derivative represents the original function.",
  ["A cancellation on the whole line","Let ~F=x\\sinh^{-1}x-\\sqrt{1+x^2}~. Then ~F'=\\sinh^{-1}x+x/\\sqrt{1+x^2}-x/\\sqrt{1+x^2}=\\sinh^{-1}x~. Also ~F''=1/\\sqrt{1+x^2}>0~, so the stationary point at zero is a minimum with value ~-1~."]);
ask("A product at zero","Find the derivative of ~x\\sinh^{-1}x~ at zero.",
  e,start(0,0),0,"Use the two terms of the product rule.",
  "The derivative is ~\\sinh^{-1}x+x/\\sqrt{1+x^2}~.",
  "Both terms vanish at zero, so the derivative is 0.");
ask("Identify a coefficient","Choose k so that ~x\\sinh^{-1}x+k\\sqrt{1+x^2}~ has derivative ~\\sinh^{-1}x~ everywhere.",
  e,start(2,1),-1,"Group the terms with a radical underneath.",
  "The derivative is ~\\sinh^{-1}x+(1+k)x/\\sqrt{1+x^2}~.",
  "For cancellation for every x we need ~1+k=0~, giving ~k=-1~.");
ask("Check a second derivative","For ~F=x\\sinh^{-1}x-\\sqrt{1+x^2}~, calculate ~F''(3/4)~.",
  e,start(0,1),"4/5","Use the cancellation before differentiating again.",
  "The first derivative is ~\\sinh^{-1}x~, so ~F''=1/\\sqrt{1+x^2}~.",
  "At ~3/4~ this gives ~1/\\sqrt{25/16}=4/5~.");
ask("Change to a circular inverse","For ~-1<x<1~, choose k so that the derivative of ~x\\sin^{-1}x+k\\sqrt{1-x^2}~ equals ~\\sin^{-1}x~.",
  e,start(-2,1),1,"The radical now contributes a negative term.",
  "We get ~\\sin^{-1}x+(1-k)x/\\sqrt{1-x^2}~.",
  "Hence ~1-k=0~, so ~k=1~.");
ask("A second derivative of a product","If ~y=x\\cos^{-1}x~, find ~y''(0)~.",
  e,start(-1,0),-2,"Differentiate the product twice before substituting.",
  "For ~f=\\cos^{-1}x~, ~y'=f+xf'~ and ~y''=2f'+xf''~.",
  "At zero ~f'(0)=-1~, hence ~y''(0)=-2~.");
ask("An inverse described by an equation","Let f be the inverse of ~g(u)=u+\\sinh u~. Find ~f'(0)~.",
  e,start(1,1),"1/2","Locate the input giving zero and invert its nonzero slope.",
  "Since ~g'(u)=1+\\cosh u>0~ and ~g(0)=0~, the inverse has ~f(0)=0~.",
  "Differentiating ~g(f(x))=x~ gives ~f'(0)=1/g'(0)=1/2~.");
ask("Composing with the original function","Find the derivative of ~\\cosh^{-1}(\\cosh x)~ at ~x=-2~.",
  e,start(3,0),-1,"The principal inverse always gives a non-negative result.",
  "Evenness of hyperbolic cosine gives ~\\cosh^{-1}(\\cosh x)=\\lvert x\\rvert~.",
  "For negative x this equals ~-x~, so the derivative is ~-1~.");

section("Exit check",undefined,7,[28,29,30],
  "Identify the principal range, differentiate the defining relation, then apply the inner rate and check the result against the original domain.",
  ["A difference of logs","For ~-1<x<1~, ~\\tanh^{-1}x=\\frac12[\\ln(1+x)-\\ln(1-x)]~. Differentiating gives ~\\frac12[1/(1+x)+1/(1-x)]=1/(1-x^2)~, agreeing with the implicit method."]);
ask("Exit · a circular chain","At ~x=3/10~, calculate the derivative of ~\\sin^{-1}(2x)~.",
  a,start(1,0),"5/2","Check the inner value, then multiply by its derivative.",
  "The inner value is ~3/5~ and the positive denominator is ~\\sqrt{1-9/25}=4/5~.",
  "Thus ~y'=2/(4/5)=5/2~.");
ask("Exit · a logarithmic input","Calculate the slope of ~y=\\cosh^{-1}(e^x)~ at ~x=\\ln(5/4)~.",
  c,start(2,1),"5/3","Include the derivative of the exponential.",
  "At this positive input the derivative is ~e^x/\\sqrt{e^{2x}-1}~.",
  "The ratio is ~(5/4)/(3/4)=5/3~.");
ask("Exit · an inner square","At ~x=-1/2~, evaluate the derivative of ~\\tanh^{-1}(x^2)~.",
  d,start(-2,0),"-16/15","Differentiate the inner square before evaluating.",
  "Since ~x^2=1/4~ is admissible, use ~2x/(1-x^4)~.",
  "The result is ~-1/(1-1/16)=-16/15~.");

export const fp2InverseDerivativesDeck=assemble(advancedLessons.find(l=>l.id==="fp2InverseDerivatives")!,groups,cards,{model:a,seed:start(0,0)},{
  hook:"How can a function have a finite endpoint value while its graph has a vertical tangent there?",
  objective:"Derive inverse circular and hyperbolic derivatives, justify branch signs and apply the rules in products and compositions.",
  success:"I can distinguish the domain of an inverse function from the interval where it has a finite derivative.",
  codes:"9231 Further Pure Mathematics 2 · 2.3 Differentiation · Inverse functions",
  homework:"Derive the derivative of ~\\cos^{-1}(x/3)~ and state its interval. Find the slope of ~\\sinh^{-1}(2x)~ at ~3/8~. Show that ~x\\cosh^{-1}x-\\sqrt{x^2-1}~ has derivative ~\\cosh^{-1}x~ for ~x>1~.",
  examples,notes:[
    ["Circular pair","On ~(-1,1)~, inverse sine and cosine have derivatives ~\\pm1/\\sqrt{1-x^2}~ respectively."],
    ["Plus sign","~(\\sinh^{-1}x)'=1/\\sqrt{1+x^2}~ and ~(\\tan^{-1}x)'=1/(1+x^2)~."],
    ["Principal branch","~(\\cosh^{-1}x)'=1/\\sqrt{x^2-1}~ for ~x>1~."],
    ["Open interval","~(\\tanh^{-1}x)'=1/(1-x^2)~ for ~-1<x<1~."],
    ["Composition","Verify the original input, choose the branch and multiply by the inner derivative."]
  ]
});
