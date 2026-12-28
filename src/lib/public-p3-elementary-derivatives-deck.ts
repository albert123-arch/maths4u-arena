import {advancedLessons} from "./public-advanced-lessons";
import type {P3ElementaryDerivativesModel} from "./public-p3-elementary-derivatives-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ElementaryDerivativesModel>();
const exp="p3ExpGradient",log="p3LogGradient",wave="p3WaveGradient",tan="p3TanGradient",chain="p3ChainGradient";
const start=(...v:number[])=>[...v,0];


section("Measure an exponential slope",undefined,10,[1,2,4],
  "The gradient at x is the limit of the chord slope ~[f(x+h)-f(x)]/h~ as h tends to zero. For ~f(x)=e^x~ the gradient equals the height. For ~y=e^u~ with ~u=u(x)~, the chain rule gives ~dy/dx=e^u\\,du/dx~.",
  ["Read the inner rate","For ~y=4e^{3x-2}~, set ~u=3x-2~. Then ~du/dx=3~ and ~dy/du=4e^u~. Multiply to get ~dy/dx=12e^{3x-2}~. At ~x=2/3~, the exponent is zero and the gradient is 12."]);
ask("Height and slope","Find the gradient of ~y=e^x~ at ~x=\\ln 7~.",
  exp,start(0,0,1),7,"Differentiate before substituting the input.",
  "The exponential differentiates to itself, giving ~dy/dx=e^x~.",
  "At the specified point ~e^{\\ln7}=7~. Both height and gradient are 7.");
ask("A negative exponent rate","For ~y=e^{-2x}~, find the gradient at zero.",
  exp,start(0,3,2),-2,"Differentiate the exponent as well as the outer function.",
  "The exponent has derivative ~-2~, so ~dy/dx=-2e^{-2x}~.",
  "At zero the exponential factor is one. The slope is ~-2~.");
ask("Recover an unknown inner rate","For ~f(x)=3e^{kx}~, the tangent at ~x=0~ has gradient 12. Find k.",
  exp,start(0,1,3),4,"The exponential at zero is independent of k.",
  "Differentiation gives ~f'(x)=3ke^{kx}~. Hence ~f'(0)=3k~.",
  "Set ~3k=12~ and divide by 3 to obtain ~k=4~.");
ask("Differentiate a difference","Find ~f'(0)~ for ~f(x)=5e^{2x}-3e^{-x}+8~.",
  exp,start(1,1,1),13,"Keep the minus sign multiplying the second exponential.",
  "By linearity ~f'(x)=10e^{2x}+3e^{-x}~. The constant differentiates to zero.",
  "At zero the gradient is ~10+3=13~.");
ask("A shrinking chord","A chord of ~y=e^x~ joins the inputs 0 and 0.1. By how much does its gradient exceed the gradient at zero? Give 3 decimal places.",
  exp,start(0,0,3),"0.052","Calculate the chord slope first and subtract the tangent slope.",
  "The chord slope is ~(e^{0.1}-1)/0.1=1.051709\\ldots~. The tangent at zero has gradient 1.",
  "The excess is ~0.051709\\ldots~, or ~0.052~ to 3 decimal places.","precision");

section("Keep the logarithm domain",undefined,11,[6,7,9,10],
  "For ~y=\\ln u~, the derivative with respect to u is ~1/u~. Therefore ~dy/dx=u'/u~ on the original domain ~u>0~. The quotient alone may have a value at inputs where the logarithm is missing.",
  ["A decreasing argument","For ~y=\\ln(7-2x)~, require ~7-2x>0~, so ~x<7/2~. The derivative is ~-2/(7-2x)~. Its value at ~x=2~ is ~-2/3~. At 4 the original curve has no point."]);
ask("Find a reciprocal slope","Find the gradient of ~y=\\ln x~ at ~x=5/2~.",
  log,start(4,0,0),"2/5","Check the input is positive.",
  "For ~x>0~, the gradient is ~1/x~.",
  "Substitution gives ~1/(5/2)=2/5~.");
ask("Translate before dividing","For ~y=\\ln(2x+1)~, find ~dy/dx~ at ~x=1~.",
  log,start(4,1,1),"2/3","The numerator is the rate of the inner expression.",
  "Differentiate to get ~2/(2x+1)~ for ~x>-1/2~.",
  "At 1 the argument is positive and the gradient is ~2/3~.");
ask("Choose the complete domain","Which interval is the domain of the derivative of ~\\ln(1-2x)~?",
  log,start(2,3,1),"x < 1/2","Check the original function before looking at its derivative.",
  "The argument must satisfy ~1-2x>0~, which gives ~x<1/2~.",
  "The derivative ~-2/(1-2x)~ is valid throughout precisely this interval.",
  ["x ≠ 1/2","x > 1/2","x < 1/2","All real x"]);
ask("A squared input","For ~f(x)=\\ln(x^2)~, find ~f'(-4)~.",
  log,start(-4,2,0),"-1/2","The argument is positive at every non-zero input.",
  "Apply the chain rule directly to obtain ~2x/x^2=2/x~ for ~x\\ne0~.",
  "At ~-4~ this gives ~-1/2~. Replacing the function by ~2\\ln x~ would lose this branch.");
ask("Two logarithms","For ~g(x)=2\\ln(x+2)-\\ln(3x+1)~, evaluate ~g'(0)~.",
  log,start(0,0,1),-2,"Both arguments must be positive at the point.",
  "The shared domain is ~x>-1/3~. On it, ~g'(x)=2/(x+2)-3/(3x+1)~.",
  "The input zero is allowed. The value is ~1-3=-2~.");

section("Differentiate waves in radians",undefined,10,[11,12,14,15],
  "With angles in radians, ~d(\\sin x)/dx=\\cos x~ and ~d(\\cos x)/dx=-\\sin x~. For a variable angle u, multiply these derivatives at u by ~du/dx~. A horizontal tangent occurs where the derivative is zero.",
  ["The sign and the inner rate","For ~y=3\\cos(4x)~, the derivative is ~-12\\sin(4x)~. At ~x=\\pi/8~ the angle is ~\\pi/2~, so the slope is ~-12~. The curve is crossing the axis downwards."]);
ask("A sine with twice the frequency","Find the gradient of ~y=\\sin(2x)~ at ~x=\\pi/6~.",
  wave,start(2,1,0),1,"Double the angle and remember the inner rate.",
  "The derivative is ~2\\cos(2x)~.",
  "At ~\\pi/6~ the inner angle is ~\\pi/3~. The gradient is ~2(1/2)=1~.");
ask("A descending cosine","Find the gradient of ~y=4\\cos x~ at ~x=\\pi/2~.",
  wave,start(6,0,1),-4,"Check the sign of the cosine derivative.",
  "Differentiate to obtain ~-4\\sin x~.",
  "At a right angle the sine is one, so the gradient is ~-4~.");
ask("Two signs change","For ~y=\\cos(\\pi/2-3x)~, find the gradient at zero.",
  wave,start(0,3,1),3,"Keep both negative signs.",
  "The outer derivative is negative sine. The inner derivative is ~-3~, giving ~3\\sin(\\pi/2-3x)~.",
  "At zero the sine is one, so the gradient is 3.");
ask("A sum of wave slopes","Evaluate ~f'(0)~ for ~f(x)=2\\sin(3x)+5\\cos(2x)~.",
  wave,start(0,1,0),6,"Differentiate each term with its own inner multiplier.",
  "This gives ~f'(x)=6\\cos(3x)-10\\sin(2x)~.",
  "Use ~\\cos0=1~ and ~\\sin0=0~ to obtain 6.");
ask("First stationary point","For ~y=\\sin(2x)~, give the least positive stationary input as a coefficient of ~\\pi~.",
  wave,start(3,1,0),"1/4","Set the gradient equal to zero.",
  "The condition is ~2\\cos(2x)=0~. The first positive zero of cosine occurs at ~\\pi/2~.",
  "Hence ~2x=\\pi/2~ gives ~x=\\pi/4~, so the coefficient is ~1/4~.");

section("Separate tangent and inverse tangent",undefined,10,[16,18,20],
  "Differentiate ~\\tan u~ to obtain ~u'\\sec^2u~ wherever ~\\cos u\\ne0~. For inverse tangent, ~y=\\arctan u~ gives ~y'=u'/(1+u^2)~. Inverse tangent accepts all real inputs. The notation ~\\tan^{-1}~ here denotes the inverse function.",
  ["Where the denominator comes from","If ~y=\\arctan x~, then ~\\tan y=x~ with ~-\\pi/2<y<\\pi/2~. Differentiate with respect to x to obtain ~\\sec^2 y\\,dy/dx=1~. Since ~\\sec^2 y=1+\\tan^2 y=1+x^2~, we get ~dy/dx=1/(1+x^2)~."]);
ask("A tangent slope","Find the gradient of ~y=\\tan x~ at ~x=\\pi/3~.",
  tan,start(4,0,0),4,"Write secant squared using cosine.",
  "The derivative is ~1/\\cos^2 x~. At ~\\pi/3~ the cosine is ~1/2~.",
  "Thus the gradient is ~1/(1/2)^2=4~.");
ask("An input with no tangent point","Which listed x cannot be used to find the gradient of ~y=\\tan(2x)~?",
  tan,start(3,1,0),"π/4","Check where cosine of the doubled angle vanishes.",
  "The derivative is ~2\\sec^2(2x)~ when the curve exists. The original tangent needs ~\\cos(2x)\\ne0~.",
  "At ~x=\\pi/4~ the angle is ~\\pi/2~. The cosine is zero, so the curve and gradient are missing.",
  ["0","π/6","π/4","π/2"]);
ask("Inverse tangent at a scaled input","For ~y=\\arctan(2x)~, evaluate ~dy/dx~ at ~x=1~.",
  tan,start(4,1,1),"2/5","Square the entire inner expression.",
  "Use ~dy/dx=2/[1+(2x)^2]~.",
  "At 1 this becomes ~2/(1+4)=2/5~.");
ask("A decreasing inverse tangent","Find the gradient of ~y=\\arctan(1-3x)~ at ~x=0~.",
  tan,start(0,3,1),"-3/2","The outer derivative is positive and the inner rate is negative.",
  "The derivative is ~-3/[1+(1-3x)^2]~.",
  "Substitute zero to give ~-3/(1+1)=-3/2~.");
ask("Two inputs with equal slope","Find both real x for which the gradient of ~y=\\arctan x~ is ~1/5~.",
  tan,start(5,0,1),[-2,2],"The denominator is positive, so cross multiplication is valid.",
  "Solve ~1/(1+x^2)=1/5~ to get ~x^2=4~.",
  "The roots are ~-2~ and 2. Both give the required gradient.");

section("Trace a composition",undefined,12,[21,22,24,26],
  "Label each inner function. Multiply the local rates for a chain and add the derivatives of separate terms. A zero inner rate produces a stationary point when the outer derivative is finite. Keep the original domain throughout.",
  ["A wave inside a logarithm","For ~f(x)=\\ln(2+\\sin x)~, the argument lies between 1 and 3 and is always positive. Its derivative is ~\\cos x~, hence ~f'(x)=\\cos x/(2+\\sin x)~. At zero the gradient is ~1/2~."]);
ask("One positive quadratic","Find ~f'(-2)~ for ~f(x)=\\ln(1+x^2)~.",
  chain,start(-8,0,0),"-4/5","Both inputs of equal magnitude give the same height. Their slopes need not agree.",
  "The inner derivative is ~2x~ and the argument is always positive. Thus ~f'(x)=2x/(1+x^2)~.",
  "At ~x=-2~ the numerator is ~-4~ and the denominator is 5. The gradient is ~-4/5~.");
ask("A stationary input","For ~y=\\sin(x^2+1)~, find the gradient at ~x=0~.",
  chain,start(0,1,1),0,"Inspect the inner derivative before evaluating the cosine.",
  "By the chain rule ~dy/dx=2x\\cos(x^2+1)~.",
  "At zero the inner rate vanishes and the cosine is finite, so the gradient is zero.");
ask("An inverse tangent composition","Calculate ~dy/dx~ at ~x=-1~ for ~y=\\arctan(1+x^2)~.",
  chain,start(-4,0,2),"-2/5","The square in the denominator applies to the entire argument.",
  "We have ~dy/dx=2x/[1+(1+x^2)^2]~.",
  "At ~-1~ the argument is 2 and the inner rate is ~-2~, giving ~-2/5~.");
ask("An exponential of a sine","For ~f(x)=e^{\\sin(3x)}~, find ~f'(0)~.",
  exp,start(0,1,2),3,"Work from the exponential through the sine to the linear input.",
  "The chain gives ~f'(x)=e^{\\sin(3x)}\\cos(3x)\\cdot3~.",
  "At zero this equals ~e^0(1)(3)=3~.");
ask("A logarithm inside a wave","For ~y=\\sin(\\ln x)~, find the gradient at ~x=1~.",
  log,start(4,0,0),1,"Keep the logarithm domain and differentiate both layers.",
  "For ~x>0~, ~dy/dx=\\cos(\\ln x)/x~.",
  "The argument ~\\ln1=0~ and the denominator is one. Thus the gradient is 1.");
ask("A squared logarithm","Find the gradient of ~y=(\\ln x)^2~ at ~x=e^2~ in the form ~k/e^2~. Give k.",
  log,start(6,0,0),4,"Differentiate the outer square and multiply by the rate of the logarithm.",
  "For ~x>0~, ~dy/dx=2\\ln x/x~.",
  "At ~x=e^2~, the logarithm is 2. The gradient is ~4/e^2~, so ~k=4~.");
ask("A sum with opposing rates","For ~f(x)=\\ln(1+x^2)-2\\arctan x~, find the real input where the gradient vanishes.",
  chain,start(4,1,0),1,"The two derivatives share a denominator.",
  "Combine to obtain ~f'(x)=(2x-2)/(1+x^2)~.",
  "The denominator is positive. Thus the only stationary input solves ~2x-2=0~, giving 1.");

section("Check the point and the inner factor",undefined,7,[28,29,30],
  "Check the input in the original curve, differentiate symbolically and substitute last. Use the slope sign and a nearby chord to check whether the result is plausible.",
  ["Two rates at zero","For ~y=\\ln(1+e^{2x})~, the argument is always positive. Its derivative is ~2e^{2x}~, so ~dy/dx=2e^{2x}/(1+e^{2x})~. At zero the numerator and denominator are both 2. The gradient is one."]);
ask("Exit · find the domain edge","For ~y=\\ln(5-4x)~, give the upper endpoint of the derivative domain, then the gradient at zero.",
  log,start(0,3,1),["5/4","-4/5"],"The endpoint is excluded even though you are asked to report it.",
  "Positivity requires ~5-4x>0~, or ~x<5/4~. The upper endpoint is ~5/4~.",
  "The derivative is ~-4/(5-4x)~, which equals ~-4/5~ at zero.","ordered");
ask("Exit · read an inverse rate","Find the gradient at ~x=2~ of ~y=3\\arctan(x/2)~.",
  tan,start(4,0,1),"3/4","Include the constant multiplier and the derivative of the inner half.",
  "The gradient function is ~(3/2)/[1+(x/2)^2]~.",
  "At ~x=2~ the denominator is 2. The result is ~3/4~.");
ask("Exit · combine three terms","Evaluate the gradient of ~y=e^{-2x}+4\\sin x-\\cos(3x)~ at zero.",
  wave,start(0,0,0),2,"Differentiate each term, including the sign before cosine.",
  "The derivative is ~-2e^{-2x}+4\\cos x+3\\sin(3x)~.",
  "At zero the three contributions are ~-2,4,0~, giving a gradient of 2.");

export const p3ElementaryDerivativesDeck=assemble(advancedLessons.find(l=>l.id==="p3ElementaryDerivatives")!,groups,cards,{model:exp,seed:start(0,0,0)},{
  hook:"A short chord estimates the local rate. What changes if the inner input moves twice as fast or in the opposite direction?",
  objective:"Use elementary derivatives, linearity and the chain rule for exponential, logarithmic, trigonometric and inverse tangent functions.",
  success:"I can check a domain, identify each inner rate and evaluate an exact gradient using radians.",
  codes:"9709 P3 · 3.4 Differentiation · Elementary derivatives and the chain rule",
  homework:"Find the gradient of ~e^{1-3x}~ at ~x=1/3~. State the domain of ~\\ln(4-x^2)~ and find its gradient at 1. Find the real solutions of ~f'(x)=1~ for ~f(x)=2\\arctan x~.",
  examples,notes:[
    ["Chain","Evaluate the outer derivative at the current inner value and multiply by the inner rate."],
    ["Exponential","The exponential keeps its form. Its exponent contributes a factor."],
    ["Logarithm","Divide the argument derivative by the positive argument."],
    ["Waves","Use radians and check the minus sign for cosine."],
    ["Inverse tangent","Divide the inner rate by one plus the square of the full input."]
  ]
});
