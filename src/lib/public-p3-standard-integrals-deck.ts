import {advancedLessons} from "./public-advanced-lessons";
import type {P3StandardIntegralsModel} from "./public-p3-standard-integrals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3StandardIntegralsModel>();
const exp="p3ExpArea",log="p3LinearLog",wave="p3WavePrimitive",sec="p3SecArea",arc="p3ArcArea";
const start=(...v:number[])=>[...v,0];


section("Undo a constant inner rate",undefined,10,[1,3,5],
  "A primitive F satisfies ~F'(x)=f(x)~. All primitives on one interval differ by a constant. To integrate a function of ~ax+b~ for non-zero a, find the basic primitive and divide by a, including its sign. Differentiate your result to check.",
  ["A cooling sensor","A reading has rate ~-6e^{-3t}~ and starts at 9. Try ~R=ke^{-3t}+C~. Differentiating gives ~-3k=-6~, so ~k=2~. At zero, ~2+C=9~. Hence ~R=2e^{-3t}+7~. Its change from zero to t is ~2(e^{-3t}-1)~."]);
ask("Divide by the inner rate","Write ~\\int e^{2x}\\,dx=ke^{2x}+C~. Find k.",
  exp,start(6,0,0),"1/2","Differentiate the right side and match the multiplying factor.",
  "Differentiating gives ~2ke^{2x}~. It must agree with ~e^{2x}~ at every x.",
  "Equating the factors gives ~2k=1~, so ~k=1/2~.");
ask("A falling exponential","If ~F'=9e^{4-6x}~ and ~F=Ae^{4-6x}+C~, find A.",
  exp,start(-3,1,1),"-3/2","Identify the coefficient of x in the exponent.",
  "The derivative of the trial function is ~-6Ae^{4-6x}~. The shift 4 contributes no factor.",
  "Solve ~-6A=9~ to get ~A=-3/2~.");
ask("Fix the starting height","For ~y'=10e^{2x}~ with ~y(0)=2~, write ~y=Ae^{2x}+B~. Give A then B.",
  exp,start(0,0,1),[5,-3],"Use the rate first and then the initial value.",
  "Matching derivative factors gives ~2A=10~, so ~A=5~.",
  "Since ~e^0=1~, use ~5+B=2~ to obtain ~B=-3~. Thus ~y=5e^{2x}-3~.","ordered");
ask("Two exponential rates","Find A then B if ~\\int(4e^{x/2}-3e^{-x})\\,dx=Ae^{x/2}+Be^{-x}+C~.",
  exp,start(5,1,0),[8,3],"Match the two independent exponential terms separately.",
  "Differentiation gives ~\\tfrac A2e^{x/2}-Be^{-x}~. Equate the two coefficients.",
  "From ~A/2=4~ and ~-B=-3~ we obtain ~A=8,B=3~.","ordered");
ask("Logarithmic upper limit","Find the exact value of ~\\int_0^{\\ln 2}3e^{2x}\\,dx~.",
  exp,start(5,0,0),"9/2","Use the upper value minus the lower value. At zero the exponential is one.",
  "An antiderivative is ~\\tfrac32e^{2x}~. At the upper limit ~e^{2\\ln2}=4~.",
  "Subtract the lower value to obtain ~\\tfrac32(4-1)=9/2~.");

section("Keep the whole reciprocal branch",undefined,11,[6,7,9,10],
  "For ~a\\ne0~, a primitive of ~1/(ax+b)~ is ~\\ln|ax+b|/a~ on either side of the missing input. The absolute value keeps the logarithm real. A definite integral needs a continuous branch all the way between the limits.",
  ["Stay left of the break","For ~\\int_0^1 6/(2x-5)\\,dx~, the denominator stays negative. Use ~3\\ln|2x-5|~. The change is ~3\\ln3-3\\ln5=3\\ln(3/5)~, negative as expected."]);
ask("Reverse the sign inside","Find k if ~\\int 8/(3-4x)\\,dx=k\\ln|3-4x|+C~.",
  log,start(4,1,0),-2,"The derivative of the denominator supplies a negative multiplier.",
  "The derivative of the trial logarithm is ~-4k/(3-4x)~ on either branch.",
  "Match ~-4k=8~ to obtain ~k=-2~.");
ask("Ratio of endpoint magnitudes","For ~\\int_0^1 1/(x-2)\\,dx=\\ln r~, find the positive number r.",
  log,start(8,1,0),"1/2","Evaluate the absolute value at both limits.",
  "The denominator remains negative. The primitive ~\\ln|x-2|~ has values ~\\ln1~ and ~\\ln2~ at the upper and lower limits.",
  "The difference is ~\\ln(1/2)~, so ~r=1/2~. Its logarithm is negative.");
ask("One safe interval","On which closed interval is ~1/(2x+3)~ continuous throughout?",
  log,start(-6,0,0),"[−1, 2]","Locate the missing input before looking at endpoints.",
  "The denominator vanishes at ~x=-3/2~. Any interval containing that value fails.",
  "Only the interval from ~-1~ to 2 stays entirely to its right.",
  ["[−2, 0]","[−4, −1]","[−1, 2]","[−3, 3]"]);
ask("An endpoint hides in a logarithm","For ~b>0~, the integral ~\\int_0^b 3/(3x+2)\\,dx~ equals ~\\ln7~. Find b.",
  log,start(6,0,1),4,"Use a logarithm of a ratio and undo it by exponentiation.",
  "The primitive is ~\\ln(3x+2)~ on this interval. Therefore ~\\ln((3b+2)/2)=\\ln7~.",
  "Equate the arguments. From ~3b+2=14~ obtain ~b=4~.");
ask("A pole between the endpoints","Can ~\\int_{-1}^2 1/x\\,dx~ be evaluated as an ordinary finite definite integral?",
  log,start(-3,1,1),"No, there is a pole at zero","Check the interval before using the endpoint rule.",
  "The denominator vanishes between the limits. As x approaches zero from above, ~\\ln x~ tends to negative infinity.",
  "The separate right-hand integral diverges. Subtracting endpoint logarithms across zero is invalid.",
  ["Yes, it is ln 2","No, there is a pole at zero","Yes, it is zero"]);

section("Reverse a wave in radians",undefined,10,[11,12,14,15],
  "The derivative of sine is cosine, and the derivative of cosine is negative sine. A primitive of ~\\sin(ax+b)~ is ~-\\cos(ax+b)/a~, while a primitive of ~\\cos(ax+b)~ is ~\\sin(ax+b)/a~. Use radians throughout.",
  ["Two minus signs","To integrate ~5\\sin(3-2x)~, try ~A\\cos(3-2x)~. Its derivative is ~2A\\sin(3-2x)~. This gives ~A=5/2~ and the primitive ~\\tfrac52\\cos(3-2x)+C~."]);
ask("A cosine coefficient","Find A if ~\\int 7\\sin(2x)\\,dx=A\\cos(2x)+C~.",
  wave,start(5,0,1),"-7/2","Differentiating a cosine introduces a minus sign.",
  "The trial derivative is ~-2A\\sin(2x)~.",
  "Matching gives ~-2A=7~, hence ~A=-7/2~.");
ask("Shift and reversal","For ~F'=3\\cos(1-5x)~, write ~F=B\\sin(1-5x)+C~. Give B.",
  wave,start(-6,1,0),"-3/5","The slope of the angle carries the sign.",
  "Differentiation gives ~-5B\\cos(1-5x)~. The target multiplier is 3.",
  "Therefore ~B=3/(-5)=-3/5~.");
ask("Return to the start","Evaluate ~\\int_0^{\\pi}4\\cos(2x)\\,dx~.",
  wave,start(6,1,1),0,"Use one complete cycle of the angle.",
  "A primitive is ~2\\sin(2x)~. The angle runs from zero to ~2\\pi~.",
  "Both endpoint values are zero. Positive and negative contributions cancel.");
ask("Recover a wave through a point","Suppose ~y'=6\\sin(3x)~ and ~y(0)=5~. Find ~y(\\pi/3)~.",
  wave,start(0,0,1),9,"First find the vertical shift of the primitive.",
  "Integrate to obtain ~y=-2\\cos(3x)+C~. The initial value gives ~-2+C=5~, so ~C=7~.",
  "At ~\\pi/3~, cosine has argument ~\\pi~. Thus ~y=2+7=9~.");
ask("A quarter of a cycle","Calculate ~\\int_0^{\\pi/8}10\\cos(4x)\\,dx~.",
  wave,start(4,1,0),"5/2","Convert both limits to angles only when evaluating the primitive.",
  "The primitive is ~\\tfrac52\\sin(4x)~. Its endpoint angles are ~\\pi/2~ and zero.",
  "The result is ~\\tfrac52(1-0)=5/2~.");

section("Recognise the derivative of tangent",undefined,10,[16,18,20],
  "Since ~\\frac{d}{dx}\\tan x=\\sec^2 x~, divide by the angle rate to integrate a squared secant. Locate any zeros of cosine before evaluating limits.",
  ["A shrinking angle","On ~0\\le x\\le\\pi/2~, integrate ~3\\sec^2(x/2)~. A primitive is ~6\\tan(x/2)~. Cosine stays positive on the angle range. The integral is ~6(1-0)=6~."]);
ask("The square matters","Find k in ~\\int 15\\sec^2(3x)\\,dx=k\\tan(3x)+C~.",
  sec,start(4,0,0),5,"Differentiate tangent and include the rate of change of the angle.",
  "The derivative is ~3k\\sec^2(3x)~. The required factor is 15.",
  "Solving ~3k=15~ gives ~k=5~.");
ask("A negative angle rate","If ~F'=2\\sec^2(4-5x)~ and ~F=A\\tan(4-5x)+C~, find A.",
  sec,start(-3,1,1),"-2/5","Use the signed rate, even though the secant is squared.",
  "The trial derivative is ~-5A\\sec^2(4-5x)~ wherever cosine is non-zero.",
  "Equating coefficients gives ~A=-2/5~.");
ask("From negative to positive angles","Evaluate ~\\int_{-\\pi/8}^{\\pi/8}\\sec^2(2x)\\,dx~.",
  sec,start(6,0,0),1,"The angle never reaches a right angle.",
  "A primitive is ~\\tfrac12\\tan(2x)~. The angle ranges from ~-\\pi/4~ to ~\\pi/4~.",
  "Subtract the two values to obtain ~\\tfrac12(1-(-1))=1~.");
ask("Find a first endpoint","For ~0<b<\\pi/6~, solve ~\\int_0^b 3\\sec^2(3x)\\,dx=1~. Give b as a multiple of ~\\pi~, entering just the coefficient.",
  sec,start(2,1,1),"1/12","Use the specified interval to select the angle.",
  "The integral is ~\\tan(3b)-\\tan0~. Hence ~\\tan(3b)=1~.",
  "As ~0<3b<\\pi/2~, take ~3b=\\pi/4~. Then ~b=\\pi/12~.");
ask("Which secant is safe?","What is the smallest positive x at which ~\\sec^2(4x)~ is not defined? Enter the coefficient of ~\\pi~.",
  sec,start(8,0,1),"1/8","Find the first positive zero of cosine.",
  "The function is ~1/\\cos^2(4x)~. Its first positive pole occurs at ~4x=\\pi/2~.",
  "Divide by four to obtain ~x=\\pi/8~. A definite integral cannot cross this point.");

section("Choose the inverse tangent scale",undefined,12,[21,22,24,26],
  "For ~a>0~, the derivative of ~\\tan^{-1}(x/a)~ is ~a/(x^2+a^2)~. Therefore a primitive of ~1/(x^2+a^2)~ is ~\\tfrac1a\\tan^{-1}(x/a)~. The notation here means inverse tangent. Factor out any multiplier of the whole quadratic first.",
  ["Rescale a denominator","In ~\\int_0^3 12/(2x^2+18)\\,dx~, divide top and bottom by 2 to get ~6/(x^2+9)~. Use ~2\\tan^{-1}(x/3)~. The integral is ~2(\\pi/4-0)=\\pi/2~."]);
ask("Read the square root","If ~\\int 5/(x^2+4)\\,dx=A\\tan^{-1}(x/B)+C~ with B positive, find A then B.",
  arc,start(5,1,0),["5/2",2],"Take the positive square root of the constant term first.",
  "The denominator is ~x^2+2^2~, so the argument is ~x/2~.",
  "The derivative of ~\\tan^{-1}(x/2)~ is ~2/(x^2+4)~. Multiply by ~5/2~. Thus ~A=5/2,B=2~.","ordered");
ask("Remove a common factor","Write a primitive of ~9/(3x^2+48)~ as ~k\\tan^{-1}(x/4)+C~. Find k.",
  arc,start(6,1,1),"3/4","Divide the numerator and denominator by three.",
  "The integrand reduces to ~3/(x^2+16)~. The scale inside the inverse tangent is 4.",
  "Its derivative contributes a numerator of 4. Thus ~4k=3~ gives ~k=3/4~.");
ask("Small inner scale","Write ~\\int 1/(1+9x^2)\\,dx=k\\tan^{-1}(3x)+C~. Give k.",
  arc,start(1,0,1),"1/3","Differentiate the proposed inverse tangent directly.",
  "The derivative of ~\\tan^{-1}(3x)~ is ~3/(1+9x^2)~.",
  "The unwanted factor of three is removed by ~k=1/3~.");
ask("Two symmetric endpoints","Find the coefficient of ~\\pi~ in ~\\int_{-2}^2 3/(x^2+4)\\,dx~.",
  arc,start(8,1,0),"3/4","Evaluate the inverse tangent at both 1 and negative 1.",
  "Use ~\\tfrac32\\tan^{-1}(x/2)~. The two endpoint angles are ~\\pi/4~ and ~-\\pi/4~.",
  "Taking the difference gives ~\\tfrac32(\\pi/2)=3\\pi/4~.");
ask("Recover a starting value","The curve ~y'=4/(x^2+16)~ has ~y(4)=3+\\pi/4~. Find ~y(0)~.",
  arc,start(0,1,1),3,"The coefficient of the inverse tangent simplifies.",
  "Integration gives ~y=\\tan^{-1}(x/4)+C~. At 4 we have ~\\pi/4+C=3+\\pi/4~.",
  "Hence ~C=3~. The inverse tangent vanishes at zero, so ~y(0)=3~.");
ask("A missing positive bound","For ~b>0~, suppose ~\\int_0^b 7/(x^2+49)\\,dx=\\pi/4~. Find b.",
  arc,start(8,0,0),7,"Use the angle whose tangent is one.",
  "The integral simplifies to ~\\tan^{-1}(b/7)~. Equate it to ~\\pi/4~.",
  "Applying tangent gives ~b/7=1~. The positive solution is ~b=7~.");
ask("Decide between two inverses","Which primitive, up to a constant, belongs to ~1/(x^2+1)~?",
  arc,start(-4,0,1),"Inverse tangent of x","Check which function has slope one at zero and a smaller positive slope away from zero.",
  "Differentiating inverse tangent gives exactly ~1/(1+x^2)~.",
  "The tangent itself gives ~\\sec^2 x~ and the logarithmic choice gives ~2x/(1+x^2)~. Neither matches.",
  ["Tangent of x","Natural log of 1 + x²","Inverse tangent of x"]);

section("Check by differentiating",undefined,7,[28,29,30],
  "Identify the outside function and the rate inside it. Test a candidate by differentiation, include the constant when needed and use the limits only after checking the interval.",
  ["Separate two terms","For ~\\int(e^{-x}+2\\cos(4x))\\,dx~, integrate each term to obtain ~-e^{-x}+\\tfrac12\\sin(4x)+C~. Differentiating restores the positive exponential and the cosine coefficient 2."]);
ask("Exit · two signed coefficients","If ~F'=8e^{-4x}+6\\sin(2x)~ and ~F=Ae^{-4x}+B\\cos(2x)+C~, find A then B.",
  exp,start(4,1,1),[-2,-3],"Match the derivatives of the exponential and cosine separately.",
  "The derivative has coefficients ~-4A~ and ~-2B~ respectively.",
  "Solving ~-4A=8~ and ~-2B=6~ gives ~A=-2,B=-3~.","ordered");
ask("Exit · a negative branch","Find r if ~\\int_1^2 2/(2x-7)\\,dx=\\ln r~.",
  log,start(7,1,0),"3/5","Keep the absolute value until evaluating each endpoint.",
  "The denominator runs from ~-5~ to ~-3~, so one branch is valid. Use ~\\ln|2x-7|~.",
  "At the endpoints this gives ~\\ln3-\\ln5=\\ln(3/5)~, hence ~r=3/5~.");
ask("Exit · a scaled angle","Express ~\\int_0^5 8/(25+x^2)\\,dx~ as a multiple of ~\\pi~. Enter the multiplier.",
  arc,start(8,1,1),"2/5","Read the positive scale and evaluate both inverse tangents.",
  "A primitive is ~\\tfrac85\\tan^{-1}(x/5)~. The argument changes from 0 to 1.",
  "The value is ~\\tfrac85(\\pi/4)=2\\pi/5~, giving multiplier ~2/5~.");

export const p3StandardIntegralsDeck=assemble(advancedLessons.find(l=>l.id==="p3StandardIntegrals")!,groups,cards,{model:exp,seed:start(4,0,0)},{
  hook:"A sensor measures a rate. Move the end of the interval, then compare the shaded integral with the rise of a curve whose slope is that rate.",
  objective:"Find primitives for linear arguments and reciprocal quadratics, and evaluate exact integrals on a continuous interval.",
  success:"I can check signs and scale factors by differentiation, use a starting value and explain why the interval matters.",
  codes:"9709 P3 · 3.5 Integration · Standard integrals and linear arguments",
  homework:"Find a primitive of ~4e^{3-2x}+5\\cos(5x)~. Evaluate ~\\int_0^2 3/(3x-8)\\,dx~. Starting from ~y(0)=2~ with ~y'=6/(9+x^2)~, find ~y(3)~.",
  examples,notes:[
    ["Reverse the rate","Divide by the signed coefficient of x inside a linear argument."],
    ["Logarithm","Keep the absolute value and check for a missing input."],
    ["Waves","Integrating sine introduces a negative cosine."],
    ["Tangent","A squared secant gives tangent, subject to the angle rate."],
    ["Inverse tangent","Use the positive square root of the constant in a normalised quadratic."]
  ]
});
