import {additionalLessons} from "./public-additional-lessons";
import type {AmQuotientRuleModel} from "./public-am-quotient-rule-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmQuotientRuleModel>();
const data="amQuotientReadings",line="amFractionLines",holes="amRatioHoles",wave="amWaveQuotient",mix="amQuotientMix";
const start=(...v:number[])=>[...v,0];

section("Recover the rule from a product",undefined,10,[1,2,3,4],
  "Suppose ~y=u/v~ with differentiable u and v and ~v\\ne0~. Write ~u=yv~ and use the product rule to get ~u'=y'v+yv'~. Subtract ~yv'~, divide by v and replace y by ~u/v~. This gives ~y'=\\frac{u'v-uv'}{v^2}~. The bars show ~u'/v~ and ~-uv'/v^2~ separately.",
  ["A changing cost per item","Suppose total cost u is 12 and output v is 4, with rates 5 and 1 per hour. The average cost is 3. From ~5=4y'+3(1)~ its rate is ~1/2~ per hour. The quotient rule gives the same rate, ~\\frac{5(4)-12(1)}{4^2}=\\frac12~."]);
ask("Build the new fraction","For ~y=u/v~ at one input, ~u=4~, ~u'=3~, ~v=2~ and ~v'=1~. Give ~u'v-uv'~ and ~v^2~ in order before simplifying.",data,start(2,4,3,1),[2,4],
  "Begin with the derivative of the top times the original bottom.","The numerator is ~3(2)-4(1)=2~.",
  "The denominator is ~2^2=4~. These give gradient ~2/4=1/2~.","ordered");
ask("Use a negative denominator","At one input ~u=2~, ~u'=-1~, ~v=-2~ and ~v'=3~. Calculate the gradient of ~u/v~.",data,start(-2,2,-1,3),-1,
  "Keep the sign of v in the numerator. Square v in the denominator.","The numerator is ~(-1)(-2)-2(3)=2-6=-4~.",
  "The denominator is ~(-2)^2=4~, so the gradient is −1.");
ask("Hold the top fixed","At one point the numerator is 3 with rate 0. The denominator is 2 with rate −2. What is the gradient of the quotient?",data,start(2,3,0,-2),"3/2",
  "A smaller positive denominator makes a fixed positive quantity larger.","The numerator of the derivative is ~0(2)-3(-2)=6~.",
  "The gradient is ~6/4=3/2~. Subtracting a negative product gives a positive term.");
ask("Stop at a zero denominator","For ~y=u/v~, an input gives ~u=v=0~, ~u'=3~ and ~v'=2~. What can you conclude about the original quotient at that input?",data,start(0,0,3,2),"It has no value or gradient there.",
  "Check the quotient itself before differentiating.","The original expression requires ~v\\ne0~. Dividing zero by zero has no defined result.",
  "The given quotient has no point at that input. Dividing the two rates cannot give it a gradient there.",
  ["Its gradient is three halves.","It has no value or gradient there.","Its value and gradient are both zero."]);
ask("Solve for the bottom rate","At one input ~u=4~, ~u'=-2~ and ~v=-2~. The gradient of ~u/v~ is −1. Find ~v'~.",data,start(-2,4,-2,-2),2,
  "Call the unknown rate r and clear the squared denominator.","The equation is ~-1=\\frac{4-4r}{4}~, hence ~-4=4-4r~.",
  "Solving gives ~r=2~. Check by reversing the sign of the rate in the table.");

section("Predict the sign before substituting",undefined,10,[6,7,8,10],
  "For ~y=\\frac{ax+b}{cx+d}~, the new numerator is ~a(cx+d)-(ax+b)c=ad-bc~. The terms in x cancel. The denominator is ~\\left(cx+d\\right)^2~. On every allowed interval the sign of the gradient therefore comes from the same fixed number.",
  ["Test the subtraction order","For ~y=\\frac{x-1}{x+1}~ the numerator becomes ~(x+1)-(x-1)=2~. The slope is positive wherever ~x\\ne-1~. At zero it is 2. Reversing the products would incorrectly predict a fall."]);
ask("A negative slope at one","Find the gradient of ~y=\\frac{x+3}{x+1}~ at ~x=1~.",line,start(2,1,3,1,0),"-1/2",
  "Subtract the whole numerator of the original fraction.","The derivative is ~\\frac{(x+1)-(x+3)}{(x+1)^2}=\\frac{-2}{(x+1)^2}~.",
  "At 1 the value is ~-2/4=-1/2~.");
ask("Cancel both x terms","For ~f(x)=\\frac{2x-3}{x+2}~, evaluate ~f'(-1)~.",line,start(-2,2,-3,2,0),7,
  "Distribute the subtraction across both terms of the top expression.","The new numerator is ~2(x+2)-(2x-3)=7~.",
  "The denominator at −1 is ~(-1+2)^2=1~, giving gradient 7.");
ask("Subtract a negative product","Find the gradient of ~y=\\frac{3x+1}{1-x}~ at ~x=2~.",line,start(4,3,1,1,1),4,
  "The rate of the denominator is −1.","The new numerator is ~3(1-x)-(3x+1)(-1)=4~.",
  "At 2 the denominator is ~(-1)^2=1~, so the gradient is 4.");
ask("Read two branches","For ~y=\\frac{2-x}{x-1}~, which conclusions are correct? Select all that apply.",line,start(0,-1,2,-1,0),"Each branch falls.|There is no tangent at 1.",
  "Check the original denominator and the sign of the simplified derivative.","For ~x\\ne1~, the derivative is ~\\frac{-(x-1)-(2-x)}{(x-1)^2}=-\\frac1{(x-1)^2}~.",
  "It is negative on both branches. At 1 the original fraction is undefined.",
  ["Each branch falls.","The right branch rises.","There is no tangent at 1.","There is a horizontal tangent at 2."]);
ask("Rebuild a missing slope","For ~f(x)=\\frac{ax+2}{x+1}~, the gradient at zero is −5. Find a and then ~f'(1)~.",line,start(0,1,2,1,0),[-3,"-5/4"],
  "The new numerator is constant.","We have ~f'(x)=\\frac{a-2}{(x+1)^2}~. At zero this means ~a-2=-5~, so ~a=-3~.",
  "At 1 the numerator is still −5. Divide by 4 to get ~-5/4~.","ordered");

section("Preserve missing inputs",undefined,13,[12,14,15,17],
  "Record all zeros of the original denominator before cancelling factors. The shorter expression agrees with the original only where the original is defined. An open circle shows a missing point on an otherwise continuous piece of graph.",
  ["A line with one point removed","For ~y=\\frac{x^2-4}{x+2}~, cancelling gives ~y=x-2~ for ~x\\ne-2~. Its gradient is 1 at all allowed inputs. The open circle is at ~(-2,-4)~. The original quotient has no tangent there."]);
ask("Check by cancellation","For ~y=\\frac{x^2-1}{x-1}~, find the gradient at ~x=2~.",holes,start(4,1),1,
  "Factor the difference of two squares.","For ~x\\ne1~, ~y=x+1~, so the gradient is 1.",
  "The input 2 is allowed. The quotient rule also gives ~\\frac{4(1)-3}{1^2}=1~.");
ask("Inspect an open circle","For ~f(x)=\\frac{x^2-1}{x-1}~, why is it incorrect to report ~f'(1)=1~?",holes,start(2,1),"The original curve has no point at 1.",
  "A missing point remains missing after simplification.","The expression ~x+1~ has a point at ~(1,2)~. The original quotient excludes it.",
  "Since ~f(1)~ is undefined, its derivative there is also undefined.",
  ["The derivative of a line is zero.","The original curve has no point at 1.","The correct gradient at 1 is 2."]);
ask("Compare a value with its gradient","For ~y=\\frac{x^2+1}{x}~, give the height and the gradient at ~x=-2~ in that order.",holes,start(-4,3),["-5/2","3/4"],
  "The expression also equals ~x+1/x~ for non-zero x.","The height is ~5/(-2)=-5/2~. The derivative is ~\\frac{2x^2-(x^2+1)}{x^2}=1-\\frac1{x^2}~.",
  "At −2 it gives ~1-1/4=3/4~.","ordered");
ask("Find both flat tangents","For ~y=\\frac{x}{1+x^2}~, find both x coordinates at which the gradient is zero. Enter them in either order.",holes,start(-2,4),[-1,1],
  "The denominator is positive for every real x.","The derivative is ~\\frac{1+x^2-2x^2}{(1+x^2)^2}=\\frac{1-x^2}{(1+x^2)^2}~.",
  "The numerator vanishes at ~x=\\pm1~. Both inputs are allowed.");
ask("Keep both restrictions","Which x values must be excluded from ~y=\\frac{x^2-4}{x^2-2x}~? Enter both in either order.",holes,start(4,5),[0,2],
  "Factor the original denominator first.","The denominator is ~x(x-2)~, which vanishes at 0 and 2.",
  "Although ~x-2~ cancels with a factor in the numerator, neither 0 nor 2 belongs to the domain.");
ask("Simplify on a valid interval","For ~y=\\frac{x^2-4}{x^2-2x}~, calculate the gradient at ~x=-1~.",holes,start(-2,5),-2,
  "Cancel the common factor only after keeping both restrictions.","When ~x\\ne0,2~, the quotient becomes ~\\frac{x+2}{x}=1+\\frac2x~.",
  "The derivative is ~-2/x^2~. At −1 this gives −2.");
ask("Differentiate the denominator too","Evaluate ~f'(0)~ when ~f(x)=\\frac{1}{(x+2)^2}~.",holes,start(0,6),"-1/4",
  "The bottom rate comes from the chain rule.","The derivative is ~\\frac{-2(x+2)}{(x+2)^4}=-\\frac2{(x+2)^3}~ for ~x\\ne-2~.",
  "At zero it equals ~-2/8=-1/4~.");

section("Divide two waves",undefined,10,[18,20,22],
  "Use radians and test the denominator before evaluating any trigonometric quotient. Keep the second product in brackets until its sign is clear. The identity ~\\sin^2x+\\cos^2x=1~ can simplify the result.",
  ["Recover a known derivative","Differentiate ~\\frac{\\sin x}{\\cos x}~ where ~\\cos x\\ne0~. The numerator becomes ~\\cos^2x-\\sin x(-\\sin x)=1~. The denominator is ~\\cos^2x~, so the gradient is ~\\sec^2x~."]);
ask("Check the tangent rule","For ~y=\\frac{\\sin x}{\\cos x}~, calculate the gradient at ~x=\\frac{\\pi}{3}~.",wave,start(4,1),4,
  "At this angle the cosine is one half.","The quotient rule gives ~1/\\cos^2x~.",
  "Hence the gradient equals ~1/(1/2)^2=4~.");
ask("Reverse the quotient","Find the gradient of ~y=\\frac{\\cos x}{\\sin x}~ at ~x=\\frac{\\pi}{4}~.",wave,start(3,2),-2,
  "Reversing the roles changes the numerator and denominator.","The derivative has numerator ~-\\sin^2x-\\cos^2x=-1~ and denominator ~\\sin^2x~.",
  "At the given input ~\\sin^2x=1/2~, so the result is −2.");
ask("Add a constant below the line","At ~x=\\frac{\\pi}{2}~, find the gradient of ~y=\\frac{\\sin x}{2+\\cos x}~.",wave,start(6,3),"1/4",
  "The denominator has value 2 and rate −1.","At this input the numerator of the derivative is ~0(2)-1(-1)=1~.",
  "The bottom is ~2^2=4~, giving gradient ~1/4~.");
ask("Balance a variable and a wave","At ~x=\\frac{\\pi}{2}~, what is the gradient of ~y=\\frac{x}{\\sin x}~?",wave,start(6,4),1,
  "Find the two products separately.","The derivative is ~\\frac{\\sin x-x\\cos x}{\\sin^2x}~ wherever sine is non-zero.",
  "At this input the fraction is ~\\frac{1-0}{1}=1~.");
ask("Track two inner factors","Calculate the gradient of ~y=\\frac{\\sin(2x)}{1+\\cos(2x)}~ at ~x=\\frac{\\pi}{4}~.",wave,start(3,5),2,
  "Both angles change at rate 2.","At the given input the top and bottom both equal 1. Their rates are ~2\\cos(2x)=0~ and ~-2\\sin(2x)=-2~.",
  "The gradient is ~\\frac{0(1)-1(-2)}{1^2}=2~.");

section("Use an independent check",undefined,11,[23,25,27],
  "If a denominator is exponential, a negative exponent can turn the quotient into a product for checking. A logarithm must have a positive argument. If the logarithm itself is the denominator, exclude its zeros as well.",
  ["A product as a check","For ~y=\\frac{x+2}{e^x}=(x+2)e^{-x}~, differentiation gives ~e^{-x}-(x+2)e^{-x}=-(x+1)e^{-x}~. The quotient rule gives the same expression after cancelling one factor of ~e^x~."]);
ask("Recognise cancellation of rates","For ~y=\\frac{e^x}{x+1}~, find the gradient at zero.",mix,start(0,1),0,
  "At zero both functions and both derivatives equal 1.","The new numerator is ~e^x(x+1)-e^x=xe^x~.",
  "At zero this vanishes and the denominator is 1. The tangent is horizontal.");
ask("Give an exact coefficient","For ~f(x)=\\frac{x}{e^x}~, write ~f'(2)=ke^{-2}~. Find k.",mix,start(4,2),-1,
  "Check the quotient rule using ~xe^{-x}~.","The derivative is ~\\frac{e^x-xe^x}{e^{2x}}=(1-x)e^{-x}~.",
  "At 2 the coefficient is ~1-2=-1~.");
ask("Divide two exponential expressions","Evaluate the gradient of ~y=\\frac{e^{2x}-1}{e^{2x}+1}~ at ~x=0~.",mix,start(0,3),1,
  "At zero the exponential equals 1 and its derivative equals 2.","The top is 0, the bottom is 2 and each rate is 2.",
  "The quotient rule gives ~\\frac{2(2)-0(2)}{2^2}=1~.");
ask("Divide a logarithm by its input","Find the gradient of ~y=\\frac{\\ln x}{x}~ at ~x=1~.",mix,start(2,4),1,
  "The input is positive and the logarithm is zero.","For ~x>0~ the derivative is ~\\frac{(1/x)x-\\ln x}{x^2}=\\frac{1-\\ln x}{x^2}~.",
  "At 1 the result is ~1-0=1~.");
ask("Choose the complete domain","Which is the full real domain for ~y=\\frac{x}{\\ln x}~?",mix,start(2,5),"Positive x except 1",
  "Check the argument and then the value of the denominator.","The logarithm requires ~x>0~. It equals zero at 1.",
  "The remaining domain is ~0<x<1~ or ~x>1~. Both intervals are needed.",
  ["All positive x","All real x except 1","Positive x except 1","Only x greater than 1"]);

section("Exit check",undefined,6,[28,29,30],
  "Check the original inputs, subtract in the right order and square the entire original denominator. After simplifying, keep all original exclusions.",
  ["Check a sign before evaluating","If u and v are positive and ~u'>0~ while ~v'<0~, then ~u'v~ is positive and ~uv'~ is negative. Subtracting makes the numerator positive. The quotient is rising."]);
ask("Exit · subtract two positive products","At one input ~u=-2~, ~u'=3~, ~v=4~ and ~v'=-2~. Find the gradient of ~u/v~.",data,start(4,-2,3,-2),"1/2",
  "The second product is positive even though both its entries are negative.","The new numerator is ~3(4)-(-2)(-2)=12-4=8~.",
  "Divide by ~4^2=16~ to get ~1/2~.");
ask("Exit · retain the logarithm","For ~y=\\frac{\\ln(x+1)}{x+1}~, write the gradient at 1 as ~\\frac{a+b\\ln2}{4}~. Give the integers a and b in order.",mix,start(2,6),[1,-1],
  "The original denominator is 2 at this input.","For ~x>-1~ the numerator of the derivative is ~\\frac1{x+1}(x+1)-\\ln(x+1)=1-\\ln(x+1)~.",
  "The gradient at 1 is ~\\frac{1-\\ln2}{4}~, so ~a=1~ and ~b=-1~.","ordered");
ask("Exit · locate a flat tangent","For ~y=\\frac{x+1}{e^{2x}}~, give the x coordinate of the horizontal tangent and the gradient at zero, in order.",mix,start(0,7),["-1/2",-1],
  "The exponential never vanishes. Set the remaining factor of the gradient to zero.","The gradient simplifies to ~\\frac{e^{2x}-2(x+1)e^{2x}}{e^{4x}}=(-2x-1)e^{-2x}~.",
  "For a horizontal tangent, ~-2x-1=0~, so ~x=-1/2~. At zero the gradient is −1.","ordered");

export const amQuotientRuleDeck=assemble(additionalLessons[96],groups,cards,{model:data,seed:start(2,4,3,1)},{
  hook:"When the positive numerator and denominator are both growing, how can you tell whether the fraction itself is rising?",
  objective:"Differentiate quotients, preserve excluded inputs and check simplified expressions across algebraic and transcendental functions.",
  success:"I can derive the subtraction order from the product rule, use the squared denominator and explain why a cancelled factor can leave a gap.",
  codes:"0606 · 14.4 · Quotients of functions",
  homework:"Find the gradient of ~\\frac{x-1}{x+3}~ at 1. Give the domain and derivative of ~\\frac{x^2-9}{x-3}~. Calculate the gradient of ~\\frac{\\cos x}{2+\\sin x}~ at zero in radians.",
  examples,notes:[
    ["Original denominator","Exclude every input that makes it zero."],
    ["Order","Multiply the top rate by the bottom value first."],
    ["Subtraction","Subtract the whole second product."],
    ["Square","Divide by the square of the original denominator."],
    ["Cancellation","Keep the original domain after simplifying."]
  ]
});
