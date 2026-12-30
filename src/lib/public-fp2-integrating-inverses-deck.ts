import {advancedLessons} from "./public-advanced-lessons";
import type {FP2IntegratingInversesModel} from "./public-fp2-integrating-inverses-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2IntegratingInversesModel>();
const a="fp2IntegratingInversesAngles",b="fp2IntegratingInversesRadicals",c="fp2IntegratingInversesRatios",d="fp2IntegratingInversesParts",e="fp2IntegratingInversesHalf";
const start=(...v:number[])=>[...v,0];

section("Integrate a principal angle by parts",undefined,10,[1,2,4],
  "Treat a lone inverse function as a product with 1. Choose the inverse as u and ~dv=dx~. Then ~\\int u\\,dx=xu-\\int xu'\\,dx~. The derivative leaves a root or a quadratic denominator. Keep the original real domain in view.",
  ["A sign from the radical","With ~u=\\sin^{-1}x~, the remaining integral is ~\\int x/\\sqrt{1-x^2}\\,dx=-\\sqrt{1-x^2}+C~. Subtracting gives ~\\int\\sin^{-1}x\\,dx=x\\sin^{-1}x+\\sqrt{1-x^2}+C~ on ~-1<x<1~."]);
ask("Choose the useful factor","For ~\\int \\sin^{-1}x\\,dx~, which choice in integration by parts immediately leaves an algebraic integrand?",
  a,start(1,0),"~u=\\sin^{-1}x,\\ dv=dx~","Consider which factor has a known derivative.",
  "Differentiating the inverse gives ~1/\\sqrt{1-x^2}~ and integrating 1 gives x.",
  "The remaining integrand ~x/\\sqrt{1-x^2}~ is algebraic.",["~u=x,\\ dv=\\sin^{-1}x\\,dx~","~u=\\sin^{-1}x,\\ dv=dx~","~u=1,\\ dv=\\sin^{-1}x\\,dx~","Differentiate neither factor"]);
ask("Reverse the angle derivative","Find k if ~x\\cos^{-1}x+k\\sqrt{1-x^2}~ is a primitive of ~\\cos^{-1}x~.",
  a,start(2,1),-1,"Track the minus sign in the derivative of inverse cosine.",
  "After differentiation the extra terms are ~-x/\\sqrt{1-x^2}-kx/\\sqrt{1-x^2}~.",
  "For cancellation throughout the interval ~1+k=0~, so ~k=-1~.");
ask("Scale the angle","Find the positive k for which ~x\\sin^{-1}(x/3)+k\\sqrt{9-x^2}~ differentiates to ~\\sin^{-1}(x/3)~.",
  a,start(3,0),1,"Simplify the chain factor before comparing.",
  "The derivative of the inverse is ~1/\\sqrt{9-x^2}~. The product therefore adds ~x/\\sqrt{9-x^2}~.",
  "The radical contributes ~-kx/\\sqrt{9-x^2}~, giving ~k=1~.");
ask("Evaluate an endpoint exactly","Write ~\\int_0^{1/2}\\sin^{-1}x\\,dx=A\\pi+B\\sqrt3-1~. Give rational ~A,B~.",
  a,start(4,0),["1/12","1/2"],"At zero the radical does not vanish.",
  "A primitive is ~x\\sin^{-1}x+\\sqrt{1-x^2}~. Its upper value is ~\\pi/12+\\sqrt3/2~.",
  "Subtract the lower value 1, giving ~A=1/12,\\ B=1/2~.","ordered");
ask("Use complementary angles","Write ~\\int_0^{3/5}(\\sin^{-1}x+\\cos^{-1}x)\\,dx=k\\pi~. Find k.",
  a,start(2,1),"3/10","Compare the two principal angles.",
  "Their sum is ~\\pi/2~ throughout the interval.",
  "The integral is ~3\\pi/10~, hence ~k=3/10~.");

section("Inverse hyperbolic functions with roots",undefined,10,[6,7,9,10],
  "For ~\\sinh^{-1}x~ the remaining integral is ~\\int x/\\sqrt{x^2+1}\\,dx~. For ~\\cosh^{-1}x~ on ~x>1~ it is ~\\int x/\\sqrt{x^2-1}\\,dx~. The derivative of each root has the required form, and in both cases the root is subtracted.",
  ["A nonzero lower value","A primitive of ~\\sinh^{-1}x~ is ~x\\sinh^{-1}x-\\sqrt{1+x^2}~. Between 0 and ~3/4~ the upper value is ~\\frac34\\ln2-5/4~ and the lower value is ~-1~. The result is ~\\frac34\\ln2-1/4~."]);
ask("Recover the remaining integral","For real x, find k so that ~x\\sinh^{-1}(x/2)+k\\sqrt{x^2+4}~ is a primitive of ~\\sinh^{-1}(x/2)~.",
  b,start(1,0),-1,"Differentiate the product and the radical.",
  "The inverse derivative is ~1/\\sqrt{x^2+4}~. The extra product term is ~x/\\sqrt{x^2+4}~.",
  "The derivative of the radical has the same sign. Cancellation gives ~k=-1~.");
ask("An exact hyperbolic sine input","Write ~\\int_0^{4/3}\\sinh^{-1}x\\,dx=A\\ln3+B~. Find rational ~A,B~ in order.",
  b,start(2,0),["4/3","-2/3"],"Recognise the upper value of the inverse.",
  "At ~x=4/3~, ~\\sinh^{-1}x=\\ln3~ and ~\\sqrt{1+x^2}=5/3~.",
  "The primitive ~x\\sinh^{-1}x-\\sqrt{1+x^2}~ gives ~\\frac43\\ln3-5/3+1~.","ordered");
ask("Track the real branch","Which primitive is valid for ~\\cosh^{-1}x~ on ~x>1~?",
  b,start(3,1),"~x\\cosh^{-1}x-\\sqrt{x^2-1}~","Differentiate the inverse on its positive branch.",
  "Parts gives ~x\\cosh^{-1}x-\\int x/\\sqrt{x^2-1}\\,dx~.",
  "The integral is ~\\sqrt{x^2-1}~ up to a constant, giving the first choice.",["~x\\cosh^{-1}x-\\sqrt{x^2-1}~","~x\\cosh^{-1}x+\\sqrt{x^2-1}~","~x\\cosh^{-1}x-\\sqrt{1+x^2}~","~\\sqrt{x^2-1}~"]);
ask("Evaluate from a branch endpoint","Write ~\\int_1^{5/4}\\cosh^{-1}x\\,dx=A\\ln2+B~. Give rational ~A,B~.",
  b,start(4,1),["5/4","-3/4"],"Use continuity of the primitive at the lower endpoint.",
  "The primitive ~x\\cosh^{-1}x-\\sqrt{x^2-1}~ tends to 0 at 1.",
  "At ~5/4~ it equals ~\\frac54\\ln2-3/4~, which gives the result.","ordered");
ask("A scaled correction","Find k in ~\\int\\cosh^{-1}(3x)\\,dx=x\\cosh^{-1}(3x)+k\\sqrt{9x^2-1}+C~ for ~x>1/3~.",
  b,start(5,1),"-1/3","Compare the derivative factors 3 and 9.",
  "The product adds ~3x/\\sqrt{9x^2-1}~. The radical adds ~9kx/\\sqrt{9x^2-1}~.",
  "Set ~3+9k=0~ to obtain ~k=-1/3~.");

section("A logarithm instead of a radical",undefined,11,[11,12,14,15],
  "For inverse tangent the remaining integral after parts involves ~x/(1+x^2)~. For inverse hyperbolic tangent it involves ~x/(1-x^2)~ with ~-1<x<1~. The derivative of the denominator determines the sign.",
  ["Check a logarithmic correction","On ~(-1,1)~, ~\\int\\tanh^{-1}x\\,dx=x\\tanh^{-1}x-\\int x/(1-x^2)\\,dx=x\\tanh^{-1}x+\\frac12\\ln(1-x^2)+C~. Differentiation cancels the two fractional terms."]);
ask("Choose the logarithmic coefficient","A primitive of ~\\tan^{-1}x~ is ~x\\tan^{-1}x+k\\ln(1+x^2)~. Find k.",
  c,start(1,0),"-1/2","Use a differential of the denominator.",
  "Parts leaves the subtraction of ~\\int x/(1+x^2)\\,dx~.",
  "The remaining integral is ~\\frac12\\ln(1+x^2)+C~, giving ~k=-1/2~.");
ask("Integrate an inverse tangent","Write ~\\int_0^1\\tan^{-1}x\\,dx=A\\pi+B\\ln2~. Give rational ~A,B~.",
  c,start(2,0),["1/4","-1/2"],"Evaluate the inverse and logarithm at one.",
  "A primitive is ~x\\tan^{-1}x-\\frac12\\ln(1+x^2)~.",
  "Its value at one is ~\\pi/4-\\frac12\\ln2~ and at zero it vanishes.","ordered");
ask("A scaled hyperbolic argument","Find k in ~\\int\\tanh^{-1}(2x)\\,dx=x\\tanh^{-1}(2x)+k\\ln(1-4x^2)+C~ on ~\\lvert x\\rvert<1/2~.",
  c,start(3,1),"1/4","Differentiate the expression and compare the fractions.",
  "The extra terms have numerator ~2x-8kx~ over ~1-4x^2~.",
  "Thus ~2-8k=0~, giving ~k=1/4~.");
ask("A logarithm at both endpoints","Express ~\\int_0^{1/2}\\tanh^{-1}x\\,dx~ as ~A\\ln3+B\\ln2~ and give rational ~A,B~.",
  c,start(4,1),["3/4",-1],"Use ~\\tanh^{-1}(1/2)=\\frac12\\ln3~.",
  "The primitive at zero is zero. The upper value is ~\\frac14\\ln3+\\frac12\\ln(3/4)~.",
  "Collecting logarithms gives ~\\frac34\\ln3-\\ln2~.","ordered");
ask("Integrate a product","Write ~\\int_0^1x\\tan^{-1}x\\,dx=A\\pi+B~. Give rational ~A,B~.",
  c,start(2,0),["1/4","-1/2"],"Take ~dv=x\\,dx~ and simplify ~x^2/(1+x^2)~.",
  "Parts gives ~\\pi/8-\\frac12\\int_0^1(1-1/(1+x^2))\\,dx~.",
  "So the result is ~\\pi/8-1/2+\\pi/8=\\pi/4-1/2~.","ordered");

section("Bring the integral back",undefined,10,[16,17,19],
  "If integration by parts returns the original integral, treat the result as an equation. Use a common pair of bounds for both integrals or add a single constant once the primitive has been found.",
  ["Two passes","Write ~I=\\int e^x\\sin x\\,dx~ and ~J=\\int e^x\\cos x\\,dx~ up to constants. Parts gives ~I=e^x\\sin x-J~ and ~J=e^x\\cos x+I~. Substitution yields ~2I=e^x(\\sin x-\\cos x)~, so a primitive is ~e^x(\\sin x-\\cos x)/2~."]);
ask("First pass by parts","If ~I=\\int_0^b e^x\\sin x\\,dx~ and ~J=\\int_0^b e^x\\cos x\\,dx~, find ~I+J~.",
  d,start(1,0),"~e^b\\sin b~","Find a single product with derivative equal to the sum.",
  "We have ~(e^x\\sin x)'=e^x\\sin x+e^x\\cos x~.",
  "The lower value vanishes and the upper one is ~e^b\\sin b~.",["~e^b\\sin b~","~e^b\\cos b-1~","~e^b~","~0~"]);
ask("Second pass by parts","For the same integrands define ~I=\\int_0^b e^x\\sin x\\,dx~, ~J=\\int_0^b e^x\\cos x\\,dx~. In ~J-I=e^b\\cos b+k~, find k.",
  d,start(3,1),-1,"Check the lower endpoint of the cosine product.",
  "The derivative of ~e^x\\cos x~ is ~e^x\\cos x-e^x\\sin x~.",
  "Its value at zero is 1. Subtraction gives ~k=-1~.");
ask("Solve a definite pair","Write ~\\int_0^{\\pi/2} e^x\\sin x\\,dx=Ae^{\\pi/2}+B~. Give rational ~A,B~.",
  d,start(4,0),["1/2","1/2"],"Use a primitive valid throughout the interval.",
  "At ~\\pi/2~, ~e^x(\\sin x-\\cos x)/2=e^{\\pi/2}/2~.",
  "At zero it equals ~-1/2~, giving the result ~e^{\\pi/2}/2+1/2~.","ordered");
ask("Match a new frequency","Find ~A,B~ so ~e^x(A\\sin(2x)+B\\cos(2x))~ is a primitive of ~e^x\\cos(2x)~.",
  d,start(5,1),["2/5","1/5"],"Compare both trigonometric coefficients after differentiation.",
  "The sine coefficient is ~A-2B=0~ and the cosine coefficient is ~2A+B=1~.",
  "Substituting ~A=2B~ gives ~5B=1~, hence ~A=2/5,\\ B=1/5~.","ordered");
ask("Change the exponential rate","Find ~A,B~ so ~e^{2x}(A\\sin x+B\\cos x)~ differentiates to ~e^{2x}\\sin x~.",
  d,start(6,0),["2/5","-1/5"],"The derivative of the exponential contributes a factor of two.",
  "Matching gives ~2A-B=1~ and ~A+2B=0~.",
  "Then ~A=-2B~ and ~-5B=1~, giving ~A=2/5,\\ B=-1/5~.","ordered");

section("A rational half-angle substitution",undefined,12,[21,22,24,26],
  "Put ~t=\\tan(x/2)~ on an interval without a pole of the substitution. Then ~\\sin x=2t/(1+t^2)~, ~\\cos x=(1-t^2)/(1+t^2)~ and ~dx=2\\,dt/(1+t^2)~. Use algebra before integrating the rational expression.",
  ["Transform all three parts","For ~\\int_0^{\\pi/2}dx/(2+\\cos x)~, the new limits are 0 and 1. The denominator becomes ~(3+t^2)/(1+t^2)~. Thus the integral is ~\\int_0^1 2\\,dt/(3+t^2)=\\frac2{\\sqrt3}\\tan^{-1}(1/\\sqrt3)=\\frac{\\pi}{3\\sqrt3}~."]);
ask("Recover the differential","For ~t=\\tan(x/2)~, find k in ~dx=k\\,dt/(1+t^2)~.",
  e,start(1,0),2,"Differentiate the substitution with respect to x.",
  "We get ~dt/dx=(1+t^2)/2~.",
  "Inverting gives ~k=2~.");
ask("Transform an endpoint","If ~t=\\tan(x/2)~, find the exact value of ~t^2~ at ~x=\\pi/3~.",
  e,start(2,1),"1/3","Halve the angle first.",
  "Here ~t=\\tan(\\pi/6)=1/\\sqrt3~.",
  "Squaring gives ~1/3~.");
ask("A denominator that cancels","Evaluate ~\\int_0^{\\pi/2} dx/(1+\\cos x)~.",
  e,start(3,0),1,"Use the half-angle substitution throughout.",
  "The denominator becomes ~2/(1+t^2)~, exactly cancelling the matching factor in the differential.",
  "The result is ~\\int_0^1dt=1~.");
ask("A perfect square","Evaluate ~\\int_0^{\\pi/2} dx/(1+\\sin x)~.",
  e,start(4,1),1,"Write the denominator as a rational expression in ~t=\\tan(x/2)~.",
  "The integral becomes ~\\int_0^1 2\\,dt/(1+t)^2~.",
  "This gives ~[-2/(1+t)]_0^1=-1+2=1~.");
ask("A shifted quadratic","Under ~t=\\tan(x/2)~, the denominator ~2+\\sin x~ becomes ~2(t^2+t+1)/(1+t^2)~. Find k in ~t^2+t+1=(t+1/2)^2+k~.",
  e,start(5,0),"3/4","Complete the square before selecting a primitive.",
  "The square contributes ~t^2+t+1/4~.",
  "The remainder is ~1-1/4=3/4~.");
ask("A convenient derivative","Evaluate ~\\int_0^{\\pi/2}\\sin x/(2+\\cos x)^2\\,dx~.",
  e,start(6,1),"1/6","Look for a direct substitution before using a half angle.",
  "Put ~v=2+\\cos x~, so ~dv=-\\sin x\\,dx~. The limits are 3 and 2.",
  "The integral is ~\\int_2^3 v^{-2}\\,dv=1/2-1/3=1/6~.");
ask("An interval warning","Which value needs a split or a different parametrisation when ~t=\\tan(x/2)~ is used on ~0\\le x\\le2\\pi~?",
  e,start(3,1),"~\\pi~","Find the pole of the half-angle tangent.",
  "We need ~\\cos(x/2)=0~.",
  "This occurs at ~x=\\pi~ inside the stated interval. The transformed variable cannot cross the pole continuously.",["~\\pi/2~","~\\pi~","~3\\pi/2~","~0~"]);

section("Exit check",undefined,7,[28,29,30],
  "Look first for a direct differential. If one factor simplifies under differentiation, try parts. If a trigonometric denominator persists, test a half angle and verify the new interval.",
  ["A shortcut before parts","In ~\\int \\sinh^{-1}x/\\sqrt{1+x^2}\\,dx~, set ~v=\\sinh^{-1}x~. The remaining factor is exactly ~dv~, giving ~v^2/2+C~."]);
ask("Exit · inverse with its derivative","Write ~\\int_0^{3/4}\\frac{\\sinh^{-1}x}{\\sqrt{1+x^2}}\\,dx=k(\\ln2)^2~. Find k.",
  b,start(1,0),"1/2","Identify the derivative of the numerator.",
  "Put ~v=\\sinh^{-1}x~. The new limits are 0 and ~\\ln2~.",
  "Integrating v gives ~(\\ln2)^2/2~, so ~k=1/2~.");
ask("Exit · check a proposed primitive","Find k so ~ke^x(\\sin x+\\cos x)~ has derivative ~e^x\\cos x~.",
  d,start(2,1),"1/2","Differentiate both factors.",
  "The sine terms cancel and the cosine terms give ~2ke^x\\cos x~.",
  "Therefore ~2k=1~ and ~k=1/2~.");
ask("Exit · a half-angle coefficient","Write ~\\int_0^{\\pi/2}dx/(2-\\cos x)=k\\pi/\\sqrt3~. Find k.",
  e,start(4,0),"2/3","Use a half angle and change both endpoints.",
  "The rational integral is ~\\int_0^1 2\\,dt/(1+3t^2)~.",
  "Evaluating ~2\\tan^{-1}(\\sqrt3t)/\\sqrt3~ gives ~2\\pi/(3\\sqrt3)~, hence ~k=2/3~.");

export const fp2IntegratingInversesDeck=assemble(advancedLessons.find(l=>l.id==="fp2IntegratingInverses")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"Why might a difficult-looking inverse function become easier to integrate when multiplied by the number one?",
  objective:"Choose between direct substitution, parts, a returning integral and a rational half-angle change.",
  success:"I can justify my first step and verify an exact primitive or endpoint value independently.",
  codes:"9231 Further Pure Mathematics 2 · 2.4 Integration · Inverse functions and mixed techniques",
  homework:"Integrate ~\\cos^{-1}(x/2)~ on its real interior. Find a primitive of ~e^{2x}\\cos x~. Evaluate the integral of ~1/(1+\\sin x)~ from zero to ~\\pi/3~.",
  examples,notes:[
    ["Parts","Differentiate the inverse factor and integrate 1."],
    ["Bounds","A primitive may have a nonzero value at zero."],
    ["Return","When an integral reappears, collect like terms before dividing."],
    ["Half angle","~t=\\tan(x/2)~ gives ~dx=2\\,dt/(1+t^2)~."],
    ["Check","Inspect the branch, the interval and the derivative of the proposed answer."]
  ]
});
