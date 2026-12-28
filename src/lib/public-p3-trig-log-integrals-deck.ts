import {advancedLessons} from "./public-advanced-lessons";
import type {P3TrigLogIntegralsModel} from "./public-p3-trig-log-integrals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3TrigLogIntegralsModel>();
const square="p3SquareWave",product="p3DoubleProduct",log="p3LogMatch",tan="p3TanIntegral",branch="p3LogBranch";
const start=(...v:number[])=>[...v,0];


section("Reduce a square",undefined,11,[1,3,4,5],
  "Start from ~\\cos(2u)=1-2\\sin^2 u=2\\cos^2 u-1~. Thus ~\\sin^2u=(1-\\cos(2u))/2~ and ~\\cos^2u=(1+\\cos(2u))/2~. Integrate the constant term as well as the wave, using the new angle rate in radians.",
  ["A compressed cosine","Find a primitive of ~12\\cos^2(3x)~. Rewrite it as ~6+6\\cos(6x)~. Integrating gives ~6x+\\sin(6x)+C~. Differentiating at zero gives 12, matching the original height."]);
ask("Two parts of a squared sine","Write ~\\int\\sin^2 x\\,dx=Ax+B\\sin(2x)+C~. Give A then B.",
  square,start(6,0,0),["1/2","-1/4"],"Separate the constant term from the cosine term.",
  "The identity gives ~\\sin^2 x=1/2-\\cos(2x)/2~. The first term contributes ~x/2~.",
  "The second term contributes ~-\\sin(2x)/4~. Therefore ~A=1/2,B=-1/4~.","ordered");
ask("Choose the sign at zero","Write ~\\int 8\\cos^2(2x)\\,dx=4x+k\\sin(4x)+C~. Find k.",
  square,start(0,1,1),1,"Cosine squared is one at zero, so use the positive cosine term.",
  "Rewriting gives ~4+4\\cos(4x)~. Integrate the second term by dividing its multiplier by 4.",
  "The result is ~4x+\\sin(4x)+C~, so ~k=1~.");
ask("A complete half-wave","Find the coefficient of ~\\pi~ in ~\\int_0^{\\pi/3}6\\sin^2(3x)\\,dx~.",
  square,start(7,0,1),1,"Look at the doubled angle at both limits.",
  "The integrand becomes ~3-3\\cos(6x)~. Use the primitive ~3x-\\sin(6x)/2~.",
  "The sine term vanishes at both endpoints. The difference is ~3(\\pi/3)=\\pi~, with coefficient 1.");
ask("A fraction of a period","Write ~\\int_0^{\\pi/4} 4\\cos^2 x\\,dx=A\\pi+B~ with rational A and B. Give A then B.",
  square,start(6,1,0),["1/2",1],"At the upper limit the doubled angle is a right angle.",
  "Use ~4\\cos^2x=2+2\\cos(2x)~. A primitive is ~2x+\\sin(2x)~.",
  "At zero the value is zero. At the upper limit it is ~\\pi/2+1~, so ~A=1/2,B=1~.","ordered");
ask("Recover a value from the gradient","A curve has ~y'=8\\sin^2(2x)~ and ~y(0)=3~. At ~x=\\pi/8~ write ~y=\\pi/2+k~. Find k.",
  square,start(3,0,1),2,"Recover the constant before evaluating at the new point.",
  "Integrate ~4-4\\cos(4x)~ to obtain ~y=4x-\\sin(4x)+C~. The starting value gives ~C=3~.",
  "Substitute ~\\pi/8~ to get ~\\pi/2-1+3=\\pi/2+2~.");

section("Turn a product into one wave",undefined,9,[6,8,10],
  "When the angles match, ~2\\sin u\\cos u=\\sin(2u)~. First halve the coefficient, then integrate the doubled wave. For a squared tangent, ~\\tan^2 u=\\sec^2u-1~ is a different route to standard terms.",
  ["Keep the shift","To integrate ~6\\sin(2x+1)\\cos(2x+1)~, rewrite it as ~3\\sin(4x+2)~. Both parts of the angle double. A primitive is ~-\\tfrac34\\cos(4x+2)+C~."]);
ask("One factor of two at a time","Find k in ~\\int \\sin x\\cos x\\,dx=k\\cos(2x)+C~.",
  product,start(5,0,0),"-1/4","Use the product identity before accounting for the angle rate.",
  "Replace the product by ~\\sin(2x)/2~. A primitive of ~\\sin(2x)~ is ~-\\cos(2x)/2~.",
  "The extra half gives ~-\\cos(2x)/4~, hence ~k=-1/4~.");
ask("Triple the original angle","If ~F'=18\\sin(3x)\\cos(3x)~ and ~F=A\\cos(6x)+C~, give A.",
  product,start(6,1,1),"-3/2","Combine the product to obtain a sine with angle rate six.",
  "The product gives ~9\\sin(6x)~. The trial derivative is ~-6A\\sin(6x)~.",
  "Thus ~-6A=9~, giving ~A=-3/2~.");
ask("An exact product area","Evaluate ~\\int_0^{\\pi/4}12\\sin(2x)\\cos(2x)\\,dx~.",
  product,start(6,1,0),3,"The doubled angle runs from zero to a straight angle.",
  "Use ~6\\sin(4x)~ with primitive ~-\\tfrac32\\cos(4x)~.",
  "At the upper limit the primitive is ~3/2~. Subtracting ~-3/2~ at zero gives 3.");
ask("Align the phases","For ~\\int_0^{\\pi/2}\\sin x\\cos x\\,dx~, what is the exact value?",
  product,start(8,0,1),"1/2","The product stays non-negative on the interval.",
  "A primitive of ~\\sin(2x)/2~ is ~-\\cos(2x)/4~.",
  "Its values at the upper and lower bounds are ~1/4~ and ~-1/4~. The area is ~1/2~.");
ask("An identity for tangent squared","For ~\\int 5\\tan^2(2x)\\,dx=A\\tan(2x)+Bx+C~, find A then B on an interval without a pole.",
  tan,start(4,0,1),["5/2",-5],"Use the identity linking tangent and secant.",
  "Write the integrand as ~5\\sec^2(2x)-5~. A primitive of the squared secant is ~\\tan(2x)/2~.",
  "The result is ~\\tfrac52\\tan(2x)-5x+C~, so ~A=5/2,B=-5~.","ordered");

section("Match a logarithmic derivative",undefined,11,[11,12,13,15],
  "Write the denominator as D. Wherever D stays non-zero, the derivative of ~\\ln|D|~ is ~D'/D~. If the numerator is a constant multiple of ~D'~, keep that multiplier outside the logarithm. Compare every coefficient before deciding.",
  ["A shifted quadratic","For ~\\int(6x+9)/(x^2+3x+5)\\,dx~, the denominator derivative is ~2x+3~. Its triple is the entire numerator. Complete the square to see ~D=(x+3/2)^2+11/4>0~. The answer is ~3\\ln D+C~."]);
ask("Find the external multiplier","Express ~\\int 7x/(x^2+1)\\,dx~ as ~k\\ln(x^2+1)+C~. Find k.",
  log,start(8,0,0),"7/2","Differentiate the whole denominator.",
  "The derivative of ~x^2+1~ is ~2x~. Thus ~7x=(7/2)(2x)~.",
  "The required multiplier is ~k=7/2~. The denominator is positive for every real input.");
ask("Complete a numerator","For ~D=3x^2-4x+7~, the function ~(12x+b)/D~ equals ~kD'/D~. Give k then b.",
  log,start(-4,1,0),[2,-8],"Match the x-coefficient first, then the constant.",
  "Differentiate to obtain ~D'=6x-4~. Comparing ~12x+b=k(6x-4)~ gives ~6k=12~.",
  "Hence ~k=2~ and ~b=2(-4)=-8~. Both coefficients now agree.","ordered");
ask("Spot the near miss","Which numerator makes the integral with denominator ~x^3+2x+5~ a constant multiple of the log of the absolute denominator?",
  log,start(2,0,1),"9x² + 6","The ratio to the derivative must be constant for all x.",
  "The derivative is ~3x^2+2~. A numerator with leading coefficient 9 must be three times this derivative.",
  "Multiplying both terms by three gives ~9x^2+6~. A missing or unchanged constant spoils the match.",
  ["9x² + 2","9x² + 6","9x + 6","9x²"]);
ask("A logarithm of an exponential sum","Find A if ~\\int 10e^{2x}/(e^{2x}+4)\\,dx=A\\ln(e^{2x}+4)+C~.",
  log,start(6,1,1),5,"The constant added to the exponential has derivative zero.",
  "For ~D=e^{2x}+4~, the derivative is ~2e^{2x}~. The numerator is five times that expression.",
  "As D is positive, the primitive is ~5\\ln D+C~, so ~A=5~.");
ask("A definite logarithmic change","Calculate r if ~\\int_1^3 2x/(x^2+2)\\,dx=\\ln r~.",
  log,start(7,1,0),"11/3","Find the denominator at the endpoints in the correct order.",
  "The numerator equals the denominator derivative. Use ~\\ln(x^2+2)~ on the whole interval.",
  "The difference is ~\\ln11-\\ln3=\\ln(11/3)~, so ~r=11/3~.");

section("Integrate tangent as a quotient",undefined,10,[16,18,19],
  "Write ~\\tan u=\\sin u/\\cos u~. The cosine denominator has derivative ~-\\sin u~ with respect to u. Therefore ~\\int\\tan(ax+b)\\,dx=-\\ln|\\cos(ax+b)|/a+C~ when ~a\\ne0~ and cosine stays non-zero.",
  ["A negative inner rate","In ~\\int 8\\tan(1-4x)\\,dx~, the cosine denominator has derivative ~4\\sin(1-4x)~. Twice this derivative gives the numerator. Use ~2\\ln|\\cos(1-4x)|+C~ on any branch."]);
ask("Restore the minus sign","If ~\\int 4\\tan x\\,dx=k\\ln|\\cos x|+C~, find k.",
  tan,start(7,0,0),-4,"Write tangent as a sine divided by cosine.",
  "The derivative of ~\\ln|\\cos x|~ is ~-\\sin x/\\cos x=-\\tan x~.",
  "Thus ~-k=4~, giving ~k=-4~.");
ask("A slower angle","Find the multiplier A of ~\\ln|\\cos(x/2)|~ in a primitive of ~3\\tan(x/2)~.",
  tan,start(-7,1,1),-6,"Include the derivative of the half angle.",
  "The log derivative is ~-\\tfrac12\\tan(x/2)~. Match the factor to the required 3.",
  "The equation ~-A/2=3~ gives ~A=-6~.");
ask("A logarithm at a special angle","Write ~\\int_0^{\\pi/3}\\tan x\\,dx~ as ~\\ln r~. Find r.",
  tan,start(8,0,1),2,"Cosine stays positive on the interval.",
  "A primitive is ~-\\ln(\\cos x)~. At the upper limit the cosine is one half.",
  "The difference is ~-\\ln(1/2)+\\ln1=\\ln2~, so ~r=2~.");
ask("Change the denominator","What multiplier of ~\\ln|\\sin(3x)|~ integrates ~2\\cos(3x)/\\sin(3x)~ on a continuous interval?",
  tan,start(5,1,0),"2/3","The derivative of sine keeps a positive cosine.",
  "The denominator derivative is ~3\\cos(3x)~. The target numerator is ~2\\cos(3x)~.",
  "The ratio is ~2/3~, so multiplying the logarithm by ~2/3~ gives the required primitive.");
ask("Shift the cosine upward","Find k if ~\\int 6\\sin x/(2+\\cos x)\\,dx=k\\ln(2+\\cos x)+C~.",
  tan,start(5,0,1),-6,"The extra constant keeps the denominator positive.",
  "Here ~D'= -\\sin x~, so the numerator is ~-6D'~.",
  "Since ~2+\\cos x\\ge1~, the real logarithm is valid everywhere. Thus ~k=-6~.");

section("Check the entire interval",undefined,12,[21,22,24,26],
  "A log difference combines into the log of a positive ratio of magnitudes. First locate all zeros of the denominator. A negative branch is allowed. Crossing a pole invalidates the ordinary endpoint calculation, even when the endpoint values happen to agree.",
  ["A negative denominator","Evaluate ~\\int_0^2 2x/(x^2-9)\\,dx~. On this interval the denominator is negative and never zero. Use ~\\ln|x^2-9|~. The value is ~\\ln5-\\ln9=\\ln(5/9)~. Its sign agrees with the integrand for positive x."]);
ask("Stay between two poles","Find r in ~\\int_0^1 2x/(x^2-2)\\,dx=\\ln r~.",
  branch,start(8,1,0),"1/2","Compare the absolute denominator at one with its value at zero.",
  "The poles ~\\pm\\sqrt2~ lie outside the interval. Use ~\\ln|x^2-2|~.",
  "The endpoint difference is ~\\ln1-\\ln2=\\ln(1/2)~, hence ~r=1/2~.");
ask("Reject a false cancellation","A student gives zero for ~\\int_{-2}^{2}2x/(x^2-1)\\,dx~ because the endpoint logarithms agree. What prevents this calculation?",
  branch,start(-8,1,1),"There are two interior poles","Locate every zero of the denominator.",
  "The denominator factors as ~(x-1)(x+1)~. Both zeros lie inside the given interval and neither cancels.",
  "The separate logarithmic integrals diverge at these poles. The ordinary integral has no finite value.",
  ["There are two interior poles","The integrand is even","Logarithms cannot be subtracted"]);
ask("A safe interval to the left","Express ~\\int_{-4}^{-3}2x/(x^2-4)\\,dx~ as ~\\ln r~. Find r.",
  branch,start(-7,0,0),"5/12","Use the given lower and upper limits despite the negative coordinates.",
  "The denominator stays positive to the left of ~-2~. The primitive is ~\\ln(x^2-4)~.",
  "Its arguments at ~-3~ and ~-4~ are 5 and 12. The ratio is ~5/12~.");
ask("Recover a positive limit","For ~b>0~, the value of ~\\int_0^b 2x/(x^2+3)\\,dx~ is ~\\ln4~. Find b.",
  branch,start(5,0,1),3,"Use the lower endpoint as the denominator of a ratio.",
  "The denominator is always positive. Write ~\\ln((b^2+3)/3)=\\ln4~.",
  "Hence ~b^2+3=12~, and ~b^2=9~. Only ~b=3~ is positive.");
ask("An interval for a tangent","Which interval allows direct use of the endpoint rule for ~\\tan(2x)~?",
  tan,start(-3,0,0),"From 0 to π/6","The doubled angle must avoid every odd multiple of a right angle.",
  "The nearest positive pole occurs at ~2x=\\pi/2~, or ~x=\\pi/4~.",
  "Only the interval from zero to ~\\pi/6~ stops before the pole. Including it as an endpoint also fails.",
  ["From 0 to π/3","From 0 to π/4","From 0 to π/6"]);
ask("A constant multiplier remains outside","Write ~\\int_1^2 6x/(x^2+2)\\,dx~ as ~\\ln r~. Find r.",
  log,start(4,1,0),8,"A multiplier of a logarithm becomes a power of its argument.",
  "The numerator is three times the derivative. The integral is ~3\\ln(6/3)=3\\ln2~.",
  "Combining into one logarithm gives ~\\ln(2^3)=\\ln8~, hence ~r=8~.");
ask("Area below the axis","The curve ~y=2x/(x^2-5)~ lies below the axis for ~0<x\\le2~. Its geometric area from 0 to 2 is ~\\ln r~. Give r.",
  branch,start(7,1,0),5,"Distinguish the signed integral from the positive area.",
  "There is no pole. The signed integral is ~\\ln|4-5|-\\ln|0-5|=-\\ln5~.",
  "Negate this because the region is below the axis. The area is ~\\ln5~, so ~r=5~.");

section("Choose the first rewrite",undefined,7,[28,29,30],
  "For a square or product, check whether a double angle removes it. For a quotient, compare the numerator with the whole denominator derivative. For a definite integral, justify continuity before combining endpoint values.",
  ["A sine and a shifted denominator","The integral ~\\int_0^{\\pi/2}\\cos x/(3+\\sin x)\\,dx~ has numerator equal to the denominator derivative. The denominator stays between 3 and 4. Hence the value is ~\\ln4-\\ln3=\\ln(4/3)~."]);
ask("Exit · keep both rates","Write ~\\int 10\\sin^2(2x)\\,dx=Ax+B\\sin(4x)+C~. Enter A then B.",
  square,start(4,0,0),[5,"-5/4"],"Use a double angle twice the original argument.",
  "The integrand becomes ~5-5\\cos(4x)~. Integrating the constant gives ~5x~.",
  "The second term gives ~-5\\sin(4x)/4~, so ~A=5,B=-5/4~.","ordered");
ask("Exit · a cubic denominator","Find k if ~\\int(6x^2+4)/(x^3+2x+8)\\,dx=k\\ln|x^3+2x+8|+C~ on one branch.",
  log,start(3,0,1),2,"Match the constant as well as the leading term.",
  "The denominator derivative is ~3x^2+2~. Twice this expression gives the entire numerator.",
  "Therefore ~k=2~ wherever the denominator stays non-zero.");
ask("Exit · tangent with a scale","If ~\\int_0^{\\pi/6}4\\tan(2x)\\,dx=\\ln r~, find r.",
  tan,start(4,0,0),4,"The upper angle is one third of a straight angle.",
  "The cosine stays positive. A primitive is ~-2\\ln(\\cos(2x))~.",
  "The difference is ~-2\\ln(1/2)=2\\ln2=\\ln4~, so ~r=4~.");

export const p3TrigLogIntegralsDeck=assemble(advancedLessons.find(l=>l.id==="p3TrigLogIntegrals")!,groups,cards,{model:square,seed:start(6,0,0)},{
  hook:"Two shaded regions change as you slide a bound. Can you predict their combined area before integrating either squared wave?",
  objective:"Reduce trigonometric powers and products, recognise a logarithmic derivative and handle exact limits on one branch.",
  success:"I can explain the multiplier in a primitive, decide whether the interval is valid and distinguish signed change from geometric area.",
  codes:"9709 P3 · 3.5 Integration · Trigonometric integrals and logarithmic derivatives",
  homework:"Integrate ~6\\cos^2(4x)~. Evaluate ~\\int_0^2 4x/(x^2+4)\\,dx~. Decide whether ~\\int_0^{\\pi/3}\\tan(3x)\\,dx~ is a finite ordinary integral and justify your answer.",
  examples,notes:[
    ["Square","Use the sign of the doubled cosine to distinguish the two squares."],
    ["Product","Halve the coefficient before integrating the doubled sine."],
    ["Quotient","Compare the complete numerator with the derivative of the denominator."],
    ["Tangent","Remember the negative sign from differentiating cosine."],
    ["Bounds","Locate zeros of the denominator before subtracting logarithms."]
  ]
});
