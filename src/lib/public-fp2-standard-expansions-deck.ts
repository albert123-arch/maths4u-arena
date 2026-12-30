import {advancedLessons} from "./public-advanced-lessons";
import type {FP2StandardExpansionsModel} from "./public-fp2-standard-expansions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2StandardExpansionsModel>();
const a="fp2ExpandReplace",b="fp2ExpandMultiply",c="fp2ExpandDivide",d="fp2ExpandRate",e="fp2ExpandAccumulate";
const start=(...v:number[])=>[...v,0];

section("Substitute the entire argument",undefined,10,[1,2,4],
  "Use the standard expansions near zero from MF19. For example ~e^u=1+u+u^2/2+u^3/6+\\cdots~ and ~\\ln(1+u)=u-u^2/2+u^3/3-\\cdots~. Substitute brackets around u, expand, then retain only the requested powers. For the logarithmic series check ~-1<u\\le1~.",
  ["Shift before expanding","For ~\\ln(3+6x)~, separate ~\\ln3+\\ln(1+2x)~. Through the cubic power the polynomial is ~\\ln3+2x-2x^2+8x^3/3~. The full series requires ~-1<2x\\le1~, hence ~-1/2<x\\le1/2~."]);
ask("Choose a starting expansion","For ~\\ln(5-2x)~, which input should replace u in ~\\ln(1+u)~ after extracting a constant?",
  a,start(1,0),"~-2x/5~","Factor out the value at zero.",
  "We have ~5-2x=5(1-2x/5)~.",
  "Therefore ~\\ln(5-2x)=\\ln5+\\ln(1-2x/5)~ and ~u=-2x/5~.",["~-2x~","~-2x/5~","~2x/5~","~5-2x~"]);
ask("Check the scale factor","Give the coefficient of ~x^3~ in ~\\ln(1+2x)~.",
  a,start(2,0),"8/3","Use the cubic term of the logarithmic expansion.",
  "The term is ~u^3/3~ with ~u=2x~.",
  "Cubing the whole argument gives ~8x^3/3~.");
ask("A negative substitution","Calculate the fourth-power coefficient of ~\\ln(1-3x)~.",
  a,start(-3,1),"-81/4","Separate the sign in the expansion from the sign of the argument.",
  "The fourth term is ~-u^4/4~.",
  "At ~u=-3x~ this contributes ~-81x^4/4~.");
ask("Skip the unused powers","Find the coefficient of ~x^6~ in ~e^{-2x^2}~.",
  a,start(3,0),"-4/3","Which power of the argument reaches degree six?",
  "The cubic term is ~(-2x^2)^3/6~. Larger powers have degree at least eight.",
  "The requested coefficient is ~-8/6=-4/3~.");
ask("Transform the interval","Choose the interval of convergence of the expansion for ~\\ln(1-2x)~.",
  a,start(4,1),"~-1/2\\le x<1/2~","Transform both ends of ~-1<u\\le1~.",
  "Here ~-1<-2x\\le1~. Dividing by a negative reverses both signs.",
  "This yields ~-1/2\\le x<1/2~. The logarithm itself has a wider domain.",["~-1/2<x<1/2~","~-1/2<x\\le1/2~","~-1/2\\le x<1/2~","~x<1/2~"]);

section("Collect products by total degree",undefined,10,[6,7,9,10],
  "To obtain a specified power, pair powers whose exponents add to it. Use ~\\sin x=x-x^3/6+x^5/120+\\cdots~ and ~\\cos x=1-x^2/2+x^4/24+\\cdots~ in radians. Account for a missing constant when choosing how far to expand the other factor.",
  ["A cancellation in a product","For ~e^x\\sin x~, the cubic coefficient is ~1/2-1/6=1/3~. For power four the pairs give ~1/6-1/6=0~. For power five the coefficient is ~1/24-1/12+1/120=-1/30~."]);
ask("Choose the contributing pairs","In ~e^x\\sin x~, which sine powers contribute to the fourth-power coefficient?",
  b,start(1,0),"1 and 3","Check which sine powers are available below five.",
  "The terms of sine up to power four are ~x-x^3/6~.",
  "The linear term pairs with the exponential cubic and the cubic term pairs with the exponential linear term.",["1 and 3","0 and 4","1 and 5","Only 3"]);
ask("A product of even and mixed powers","Find the coefficient of ~x^3~ in ~e^x\\cos x~.",
  b,start(2,0),"-1/3","Use both cosine terms below degree four.",
  "The constant cosine term contributes ~1/6~ and the quadratic term contributes ~-1/2~.",
  "The sum is ~-1/3~.");
ask("A hyperbolic combination","Find the coefficient of ~x^4~ in ~\\sinh x\\sin x~.",
  b,start(-2,1),0,"Write both odd expansions through degree three.",
  "The factors begin ~x+x^3/6~ and ~x-x^3/6~.",
  "The fourth-power coefficient is ~1/6-1/6=0~.");
ask("Include all three contributions","Find the coefficient of ~x^4~ in ~e^{2x}\\cos x~.",
  b,start(3,1),"-7/24","Pair the cosine powers zero, two and four with the matching exponential terms.",
  "The three contributions are ~16/24~, ~-2/2~ and ~1/24~.",
  "Their sum is ~16/24-1+1/24=-7/24~.");
ask("A logarithmic product","Find the coefficient of ~x^3~ in ~e^x\\ln(1+x)~.",
  b,start(4,1),"1/3","The logarithm has no constant term.",
  "Using ~x-x^2/2+x^3/3~ for the logarithm gives ~1/2-1/2+1/3~.",
  "The first two terms cancel, leaving ~1/3~.");

section("Divide by matching coefficients",undefined,11,[11,12,14,15],
  "If the denominator has a nonzero constant term, write a polynomial for the quotient. Multiply back and equate coefficients from the lowest power upwards. When both parts vanish at zero, cancel the common power first and keep enough source terms.",
  ["A quotient with odd symmetry","Put ~\\tan x=x+ax^3+bx^5+\\cdots~. In ~\\tan x\\cos x=\\sin x~, compare cubes to get ~a-1/2=-1/6~, so ~a=1/3~. Then ~b-a/2+1/24=1/120~, giving ~b=2/15~."]);
ask("Use the right symmetry","When dividing the expansion of sine by that of cosine, which powers can occur in the quotient?",
  c,start(1,0),"Only odd powers","Compare values at opposite inputs.",
  "Sine is odd and cosine is even and nonzero near zero.",
  "Their quotient is odd, so only odd powers can occur.",["Only even powers","Only odd powers","All powers","Only powers divisible by three"]);
ask("Reverse a sign in the denominator","Find the cubic coefficient in ~\\tanh x=\\sinh x/\\cosh x~.",
  c,start(2,0),"-1/3","Use ~\\sinh x=x+x^3/6+\\cdots~ and ~\\cosh x=1+x^2/2+\\cdots~.",
  "Multiply ~x+ax^3~ by ~1+x^2/2~ to get cubic coefficient ~a+1/2~.",
  "Equate to ~1/6~, giving ~a=-1/3~.");
ask("A reciprocal cosine","Determine the coefficient of ~x^4~ in ~1/\\cos x~.",
  c,start(-2,1),"5/24","Set the product with cosine equal to 1.",
  "Let the reciprocal begin ~1+ax^2+bx^4~. Then ~a-1/2=0~ and ~b-a/2+1/24=0~.",
  "Thus ~a=1/2~ and ~b=1/4-1/24=5/24~.");
ask("Cancel a common factor first","Give the coefficient of ~x^2~ in the expansion of ~\\sin x/\\sinh x~ after removing the discontinuity at zero.",
  c,start(3,1),"-1/3","Divide numerator and denominator by x.",
  "The quotient is ~\\frac{1-x^2/6+\\cdots}{1+x^2/6+\\cdots}~. Its limiting value is 1.",
  "Writing ~1+ax^2+\\cdots~ gives ~a+1/6=-1/6~, so ~a=-1/3~.");
ask("Budget the source terms","To find the coefficient of ~x^4~ in ~\\sin x/x~ about zero, through which power of sine must you work?",
  c,start(4,1),5,"Track the effect of dividing by x.",
  "Division lowers each exponent by one.",
  "The target fourth power comes from the fifth power. Its coefficient is ~1/120~.");

section("Differentiate a known expansion",undefined,10,[16,17,19],
  "Inside its interval of convergence, a power series may be differentiated term by term. Begin one power further than the desired output. A useful geometric expansion is ~1/(1+x)=1-x+x^2-x^3+\\cdots~ for ~\\lvert x\\rvert<1~.",
  ["A sign before the derivative","Differentiating the geometric expansion gives ~-1/(1+x)^2=-1+2x-3x^2+4x^3-\\cdots~. Reverse all signs to obtain ~1/(1+x)^2=1-2x+3x^2-4x^3+\\cdots~. The next term is ~5x^4~."]);
ask("Retain one extra term","To find the cubic coefficient of ~f'(x)~ from a power series for f, what source power is needed?",
  d,start(1,0),4,"Follow a single term through differentiation.",
  "A term ~ax^n~ contributes ~nax^{n-1}~.",
  "Solving ~n-1=3~ gives ~n=4~.");
ask("A positive geometric ratio","Give the coefficient of ~x^3~ in ~1/(1-x)^2~.",
  d,start(-1,0),4,"Differentiate ~1/(1-x)~.",
  "The original expansion includes ~x^4~ with coefficient 1.",
  "Its derivative gives ~4x^3~, so the coefficient is 4.");
ask("Differentiate an inverse","Use ~\\tan^{-1}x=x-x^3/3+x^5/5-\\cdots~ to obtain the coefficient of ~x^4~ in ~1/(1+x^2)~.",
  d,start(2,1),1,"The target function is the derivative of the inverse tangent.",
  "Differentiate the three displayed terms to obtain ~1-x^2+x^4~.",
  "The coefficient is 1. This manipulation is valid near zero.");
ask("Check the inner rate","Use a differentiated geometric series to find the cubic coefficient of ~5/(2+3x)^2~.",
  d,start(3,1),"-135/8","Expand ~1/(2+3x)~ with ratio ~-3x/2~ and initial factor ~1/2~.",
  "The fourth-power term in the reciprocal is ~(1/2)(-3x/2)^4=81x^4/32~, giving ~81x^3/8~ after differentiation.",
  "That derivative is ~-3/(2+3x)^2~. Multiply by ~-5/3~ to obtain the required coefficient ~-135/8~.");
ask("Recover a missing input term","A function has derivative ~1-3x+5x^2-7x^3+\\cdots~. Find the coefficient of ~x^4~ in the function.",
  d,start(4,1),"-7/4","Reverse the effect of differentiating.",
  "The term ~ax^4~ would give ~4ax^3~.",
  "Thus ~4a=-7~ and ~a=-7/4~.");

section("Integrate and set the constant",undefined,12,[21,22,24,26],
  "Integrate each power and divide by its new exponent. Use the given initial value or lower limit to determine the constant. For small x, ~\\tan^{-1}x=x-x^3/3+x^5/5-\\cdots~ while ~\\tanh^{-1}x=x+x^3/3+x^5/5+\\cdots~.",
  ["A definite integral","Let ~F(x)=\\int_0^x\\tan^{-1}t\\,dt~. Since ~F(0)=0~, integration gives ~F(x)=x^2/2-x^4/12+x^6/30+\\cdots~. At ~x=1/2~ the first two terms give the estimate ~1/8-1/192=23/192~."]);
ask("An integration constant","For ~F(x)=3+\\int_0^x\\tan^{-1}t\\,dt~, find the constant term.",
  e,start(0,0),3,"Evaluate the expression at zero.",
  "The integral with equal endpoints vanishes.",
  "The remaining value ~F(0)=3~ fixes the constant.");
ask("A fifth power becomes a sixth","Find the coefficient of ~x^6~ in ~\\int_0^x\\tan^{-1}t\\,dt~.",
  e,start(1,1),"1/30","Identify the required source term.",
  "The term ~t^5/5~ contributes ~x^6/(5\\cdot6)~.",
  "The coefficient is ~1/30~.");
ask("Switch the inverse function","What is the coefficient of ~x^4~ in ~\\int_0^x\\tanh^{-1}t\\,dt~?",
  e,start(-2,1),"1/12","Check the sign of the cubic term.",
  "The inverse hyperbolic tangent contains ~+t^3/3~.",
  "Its integral contributes ~x^4/12~, so the answer is ~1/12~.");
ask("Set a scale inside the integral","Find the coefficient of ~x^4~ in ~\\int_0^x\\ln(1+2t)\\,dt~.",
  e,start(2,0),"2/3","Expand the logarithm through the cubic term.",
  "The cubic term is ~8t^3/3~.",
  "Integrating yields ~8x^4/12=2x^4/3~.");
ask("Sign under reflection","If ~F(x)=\\int_0^x\\tan^{-1}t\\,dt~, what is ~F(-x)~ for real x?",
  e,start(-3,0),"~F(x)~","Reverse both the input and integration direction.",
  "Substitute ~t=-u~. Then ~dt=-du~ and the inverse tangent changes sign.",
  "Both signs cancel, so ~F(-x)=F(x)~. This agrees with the even powers.",["~-F(x)~","~F(x)~","~F(x)+x~","Always zero"]);
ask("A removable singularity inside an integral","Find the cubic coefficient of ~\\int_0^x(\\sin t)/t\\,dt~ using the continuous extension at zero.",
  e,start(3,1),"-1/18","Remove the common factor before integrating.",
  "The integrand is ~1-t^2/6+\\cdots~, with limiting value 1 at zero.",
  "The quadratic term integrates to ~-x^3/18~, giving coefficient ~-1/18~.");
ask("A polynomial estimate","Estimate ~\\int_0^{1/2}\\tanh^{-1}t\\,dt~ with the first two nonzero terms. Give the exact polynomial value.",
  e,start(4,1),"25/192","The first two powers after integration are even.",
  "Integration of ~t+t^3/3~ gives ~x^2/2+x^4/12~.",
  "Substitution gives ~1/8+1/192=25/192~.");

section("Exit check",undefined,7,[28,29,30],
  "Choose a starting expansion, write the target power and retain every source term that can affect it. Check the interval before using a numerical estimate.",
  ["An even quotient","For ~\\cosh x/\\cos x~, let the expansion start ~1+ax^2+bx^4~. Matching with cosine gives ~a-1/2=1/2~ and ~b-a/2+1/24=1/24~. Hence ~a=1,\\ b=1/2~."]);
ask("Exit · nested substitution","Find the coefficient of ~x^4~ in ~\\ln(1+3x^2)~.",
  a,start(-1,1),"-9/2","Find the required power of the substituted argument.",
  "The second term is ~-(3x^2)^2/2~.",
  "This yields ~-9x^4/2~. Higher terms cannot contribute to power four.");
ask("Exit · a product","Find the cubic coefficient in ~e^{-x}\\sinh x~.",
  b,start(2,0),"2/3","Include the cubic term of hyperbolic sine.",
  "The linear term times ~x^2/2~ contributes ~1/2~. The cubic term times 1 contributes ~1/6~.",
  "The sum is ~2/3~.");
ask("Exit · a quotient","Find the coefficient of ~x^2~ in ~\\cos x/\\cosh x~.",
  c,start(3,1),-1,"Multiply the proposed quotient by the denominator.",
  "With ~1+ax^2+\\cdots~ for the quotient, the product has coefficient ~a+1/2~.",
  "Matching the cosine coefficient gives ~a+1/2=-1/2~, so ~a=-1~.");

export const fp2StandardExpansionsDeck=assemble(advancedLessons.find(l=>l.id==="fp2StandardExpansions")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"How can the coefficient of a fourth power depend on a fifth power in the starting expansion?",
  objective:"Select a standard expansion and control the retained powers during substitution, multiplication, division, differentiation and integration.",
  success:"I can check a coefficient by multiplying back or reversing the operation and justify the interval I use.",
  codes:"9231 Further Pure Mathematics 2 · 2.3 Differentiation · Standard expansions",
  homework:"Find the coefficient of ~x^4~ in ~e^x\\cosh x~. Expand ~\\sinh x/\\cos x~ through power five. Estimate ~\\int_0^{1/4}\\ln(1+t)\\,dt~ using three nonzero terms.",
  examples,notes:[
    ["Substitute","Replace the full argument, including any constant factor."],
    ["Product","Add the exponents of paired terms to reach the target power."],
    ["Quotient","Cancel common powers, then multiply back and match coefficients."],
    ["Differentiate","Keep one more source power than the required output power."],
    ["Integrate","Divide by the new exponent and use the initial value to fix the constant."]
  ]
});
