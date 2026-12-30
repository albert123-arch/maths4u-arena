import {advancedLessons} from "./public-advanced-lessons";
import type {FP2FurtherReductionsModel} from "./public-fp2-further-reductions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2FurtherReductionsModel>();
const a="fp2FurtherReductionsSec",b="fp2FurtherReductionsPower",c="fp2FurtherReductionsTwice",d="fp2FurtherReductionsNegative",e="fp2FurtherReductionsZero";
const start=(...v:number[])=>[...v,0];

section("Use a suggested derivative",undefined,10,[1,2,4],
  "Let ~S_n=\\int_0^{\\pi/4}\\sec^n x\\,dx~. To lower the index by two, differentiate ~\\tan x\\sec^{n-2}x~. The result is ~\\sec^n x+(n-2)\\tan^2x\\sec^{n-2}x~. Express every term using secant before integrating.",
  ["Interpret the boundary product","Using ~\\tan^2x=\\sec^2x-1~ gives ~(n-1)\\sec^n x-(n-2)\\sec^{n-2}x~. The product at the endpoints changes by ~2^{(n-2)/2}~. Thus ~(n-1)S_n=2^{(n-2)/2}+(n-2)S_{n-2}~ for integer ~n\\ge2~."]);
ask("Choose the exponent","In ~\\frac{d}{dx}(\\tan x\\sec^k x)~, the term from differentiating tangent is to be ~\\sec^8x~. Find k.",
  a,start(2,0),6,"The derivative of tangent supplies two powers.",
  "The term is ~\\sec^{k+2}x~.",
  "Thus ~k+2=8~, giving ~k=6~.");
ask("Collect the secant terms","Write ~\\frac{d}{dx}(\\tan x\\sec^4x)=A\\sec^6x+B\\sec^4x~. Give ~A,B~.",
  a,start(4,0),[5,-4],"Differentiate both factors.",
  "The result is ~\\sec^6x+4\\tan^2x\\sec^4x~.",
  "Replace ~\\tan^2x~ by ~\\sec^2x-1~ to get ~5\\sec^6x-4\\sec^4x~.","ordered");
ask("Use the even recurrence","Evaluate ~S_4=\\int_0^{\\pi/4}\\sec^4x\\,dx~.",
  a,start(4,1),"4/3","First calculate the integral of secant squared.",
  "We have ~S_2=[\\tan x]_0^{\\pi/4}=1~.",
  "The product derivative gives ~3S_4=2+2S_2=4~, so ~S_4=4/3~.");
ask("Advance one more even step","Evaluate ~\\int_0^{\\pi/4}\\sec^6x\\,dx~.",
  a,start(6,0),"28/15","Use ~S_4=4/3~.",
  "The boundary product is ~(\\sqrt2)^4=4~, giving ~5S_6=4+4S_4~.",
  "Thus ~S_6=(4+16/3)/5=28/15~.");
ask("The other starting value","For ~S_n=\\int_0^{\\pi/4}\\sec^n x\\,dx~, write ~S_3=A\\sqrt2+B\\ln(1+\\sqrt2)~. Give rational ~A,B~.",
  a,start(5,0),["1/2","1/2"],"Use the derivative of ~\\ln(\\sec x+\\tan x)~.",
  "It equals ~\\sec x~ here, so ~S_1=\\ln(1+\\sqrt2)~. The recurrence gives ~2S_3=\\sqrt2+S_1~.",
  "Divide both contributions by two to obtain ~A=B=1/2~.","ordered");

section("Rewrite an algebraic factor",undefined,10,[6,7,9,10],
  "For ~P_n=\\int_0^1(1+x^2)^n\\,dx~, differentiate ~x(1+x^2)^n~. The derivative contains ~2nx^2(1+x^2)^{n-1}~. Use ~x^2=(1+x^2)-1~ to expose the target integral and one lower index.",
  ["Keep the target on one side","The derivative simplifies to ~(2n+1)(1+x^2)^n-2n(1+x^2)^{n-1}~. Integrating gives ~(2n+1)P_n=2^n+2nP_{n-1}~. From ~P_0=1~, the first step gives ~P_1=4/3~."]);
ask("Use the chain and product rules","Find k if ~\\frac{d}{dx}[x(1+x^2)^3]=(1+x^2)^3+kx^2(1+x^2)^2~.",
  b,start(1,0),6,"Differentiate the cube and its argument.",
  "The derivative of the cube is ~6x(1+x^2)^2~.",
  "Multiplying by the existing x gives the requested coefficient ~6~.");
ask("Evaluate the second power","Find ~P_2=\\int_0^1(1+x^2)^2\\,dx~ by reduction.",
  b,start(2,0),"28/15","Use the base ~P_1=4/3~.",
  "The recurrence gives ~5P_2=4+4(4/3)~.",
  "Thus ~P_2=28/15~, also equal to ~1+2/3+1/5~.");
ask("Verify a higher value","For ~P_n=\\int_0^1(1+x^2)^n\\,dx~, calculate ~P_3~.",
  b,start(3,0),"96/35","Use ~P_2=28/15~.",
  "With ~n=3~, ~7P_3=8+6(28/15)=96/5~.",
  "Divide by seven to get ~96/35~.");
ask("Change the interval","For ~U_n=\\int_0^2(1+x^2)^n\\,dx~, calculate ~5U_2-4U_1~.",
  b,start(4,1),50,"Use the change in ~x(1+x^2)^2~ rather than two separate evaluations.",
  "Differentiation gives ~5(1+x^2)^2-4(1+x^2)~.",
  "The required combination equals ~[x(1+x^2)^2]_0^2=2(5^2)=50~.");
ask("Generalise the scale","For ~V_n=\\int_0^1(1+3x^2)^n\\,dx~, find ~7V_3-6V_2~.",
  b,start(5,0),64,"Rewrite ~3x^2~ as the bracket minus one.",
  "The derivative of ~x(1+3x^2)^3~ is ~7(1+3x^2)^3-6(1+3x^2)^2~.",
  "The integrated derivative gives ~[x(1+3x^2)^3]_0^1=64~.");

section("Apply parts twice",undefined,11,[11,12,14,15],
  "Let ~h=\\pi/2~ and ~C_n=\\int_0^h x^n\\cos x\\,dx~. Parts gives ~C_n=h^n-n\\int_0^h x^{n-1}\\sin x\\,dx~ for ~n\\ge1~. Use parts again on the new integral. Inspect the zero endpoint before dropping a product.",
  ["A reason for the index restriction","For ~n\\ge2~, ~[-x^{n-1}\\cos x]_0^h=0~. The new integral is ~(n-1)C_{n-2}~, so ~C_n=h^n-n(n-1)C_{n-2}~. Direct calculation gives ~C_0=1~ and ~C_1=h-1~. At ~n=1~ the second boundary term survives."]);
ask("Locate the missing endpoint","For ~h=\\pi/2~, evaluate ~[-\\cos x]_0^h~. This is the second boundary product when reducing ~C_1~.",
  c,start(2,0),1,"The lower product has no vanishing power of x.",
  "The upper value is zero and the lower value is ~-1~.",
  "Subtracting gives 1. This is why the first index needs its own calculation.");
ask("Select the correct recurrence","For ~C_n=\\int_0^{\\pi/2}x^n\\cos x\\,dx~ with ~n\\ge2~, find k in ~C_n=(\\pi/2)^n+kn(n-1)C_{n-2}~.",
  c,start(3,0),-1,"Track the subtraction in the first application of parts.",
  "The first remainder is ~-n\\int_0^{\\pi/2} x^{n-1}\\sin x\\,dx~.",
  "The sine integral equals ~(n-1)C_{n-2}~, so ~k=-1~.");
ask("Use the zero index","Express ~\\int_0^{\\pi/2}x^2\\cos x\\,dx~ as ~A\\pi^2+B~. Give rational ~A,B~.",
  c,start(2,1),["1/4",-2],"The zero index is the integral of cosine.",
  "Since ~C_0=1~, ~C_2=(\\pi/2)^2-2C_0~.",
  "This is ~\\pi^2/4-2~, giving ~A=1/4,\\ B=-2~.","ordered");
ask("The first odd step","Let ~h=\\pi/2~. Write ~\\int_0^h x^3\\cos x\\,dx=h^3+Ah+B~. Find integer ~A,B~.",
  c,start(3,1),[-6,6],"Use ~C_1=h-1~.",
  "After two parts steps ~C_3=h^3-6C_1~.",
  "This gives ~h^3-6h+6~, hence ~A=-6,\\ B=6~.","ordered");
ask("Check a fourth power","For ~h=\\pi/2~, write ~\\int_0^h x^4\\cos x\\,dx=h^4+Ah^2+B~. Find integer ~A,B~.",
  c,start(4,0),[-12,24],"Reduce to ~C_2=h^2-2~.",
  "The reduction reads ~C_4=h^4-12C_2~.",
  "Therefore ~C_4=h^4-12h^2+24~.","ordered");

section("Use a negative power",undefined,10,[16,17,19],
  "Set ~D_n=\\int_0^1(1+x^2)^{-n-1}\\,dx~ for integer ~n\\ge0~. At index zero the power is already negative. Differentiate ~x(1+x^2)^{-n}~ and rewrite the numerator. This choice produces ~D_n~ and ~D_{n-1}~ together.",
  ["A shifted base","The derivative is ~(1-2n)(1+x^2)^{-n}+2n(1+x^2)^{-n-1}~. Thus ~2nD_n=2^{-n}+(2n-1)D_{n-1}~ for ~n\\ge1~. Since ~D_0=\\pi/4~, ~D_1=1/4+\\pi/8~."]);
ask("Match the index","If ~D_n=\\int_0^1(1+x^2)^{-n-1}\\,dx~, which index has exponent ~-5~?",
  d,start(1,0),4,"The exponent contains a shift.",
  "Solve ~-n-1=-5~.",
  "This gives ~n=4~.");
ask("Use the starting integral","For ~D_n=\\int_0^1(1+x^2)^{-n-1}\\,dx~, find rational k in ~D_0=k\\pi~.",
  d,start(2,0),"1/4","Read the exponent at zero carefully.",
  "The integrand is ~1/(1+x^2)~, with primitive ~\\tan^{-1}x~.",
  "Thus ~D_0=\\pi/4~, giving ~k=1/4~.");
ask("Compute a negative third power","Write ~\\int_0^1(1+x^2)^{-3}\\,dx=A+B\\pi~. Give rational ~A,B~.",
  d,start(3,0),["1/4","3/32"],"This is ~D_2~. Use ~D_1=1/4+\\pi/8~.",
  "The recurrence gives ~4D_2=1/4+3(1/4+\\pi/8)~.",
  "So ~D_2=1/4+3\\pi/32~.","ordered");
ask("Check the boundary contribution","If ~D_n=\\int_0^1(1+x^2)^{-n-1}\\,dx~, evaluate ~8D_4-7D_3~.",
  d,start(4,0),"1/16","Use the integrated derivative at index four.",
  "The difference is ~[x(1+x^2)^{-4}]_0^1~.",
  "It equals ~2^{-4}=1/16~.");
ask("Check the division","Why must ~2nD_n=2^{-n}+(2n-1)D_{n-1}~ be applied upwards from a known ~D_0~?",
  d,start(6,1),"At index zero the coefficient of the target vanishes","Try solving the displayed equation for the target.",
  "One must divide by ~2n~.",
  "At zero this division fails, even though ~D_0~ itself is finite. Its value must be found independently.",["The integrand at zero index is singular","The logarithm is negative","At index zero the coefficient of the target vanishes","The area increases at every step"]);

section("Create a zero boundary product",undefined,12,[21,22,24,26],
  "For ~B_n=\\int_0^1(1-x^2)^n\\,dx~, try ~x(1-x^2)^n~. It vanishes at both ends for positive integers n. Rewrite ~x^2~ as ~1-(1-x^2)~ in the derivative to recover two consecutive powers.",
  ["No added term","Differentiation gives ~(2n+1)(1-x^2)^n-2n(1-x^2)^{n-1}~. Thus ~(2n+1)B_n=2nB_{n-1}~. Starting from ~B_0=1~, we find ~B_1=2/3~ and ~B_2=8/15~."]);
ask("Boundary test","For positive n, evaluate ~[x(1-x^2)^n]_0^1~.",
  e,start(1,0),0,"Different factors vanish at opposite ends.",
  "At zero the factor x is zero. At one the powered bracket vanishes.",
  "Both products are zero, so their difference is zero.");
ask("Identify the two coefficients","Write ~\\frac{d}{dx}[x(1-x^2)^2]=A(1-x^2)^2+B(1-x^2)~. Give ~A,B~.",
  e,start(2,0),[5,-4],"Express the extra square in terms of the bracket.",
  "The derivative is ~(1-x^2)^2-4x^2(1-x^2)~.",
  "Replacing ~x^2~ by ~1-(1-x^2)~ gives ~A=5,\\ B=-4~.","ordered");
ask("Build a third power","Evaluate ~\\int_0^1(1-x^2)^3\\,dx~ using a reduction.",
  e,start(3,0),"16/35","Use the two preceding factors before multiplying by the third.",
  "The base is 1 and ~B_2=(4/5)(2/3)=8/15~.",
  "Thus ~B_3=(6/7)(8/15)=16/35~.");
ask("A ratio without evaluation","If ~B_n=\\int_0^1(1-x^2)^n\\,dx~, determine ~B_5/B_3~.",
  e,start(4,0),"80/99","Use two factors of the recurrence.",
  "The successive ratios are ~B_4/B_3=8/9~ and ~B_5/B_4=10/11~.",
  "Their product is ~80/99~.");
ask("A weighted difference","For ~B_n=\\int_0^1(1-x^2)^n\\,dx~, find ~\\int_0^1x^2(1-x^2)^3\\,dx~ as a fraction of ~B_3~. Give the multiplier.",
  e,start(5,0),"1/9","Replace the square by one minus the bracket.",
  "The integral equals ~B_3-B_4~.",
  "Since ~B_4=(8/9)B_3~, the required multiplier is ~1/9~.");
ask("Change a square to a cube","Let ~F_n=\\int_0^1(1-x^3)^n\\,dx~. Determine ~F_2/F_1~.",
  e,start(6,1),"6/7","Differentiate ~x(1-x^3)^2~.",
  "Its derivative simplifies to ~7(1-x^3)^2-6(1-x^3)~.",
  "Both boundary products vanish, so ~7F_2=6F_1~. The ratio is ~6/7~.");
ask("Use the new base","Calculate ~\\int_0^1(1-x^3)^2\\,dx~.",
  e,start(7,0),"9/14","Use the first power and the ratio from the product derivative.",
  "The first integral is ~1-1/4=3/4~. The derivative of ~x(1-x^3)^2~ gives the multiplier ~6/7~.",
  "Thus the required integral is ~3/4\\cdot6/7=9/14~.");

section("Exit check",undefined,7,[28,29,30],
  "Decide whether the integrand suggests a product derivative, two applications of parts or an algebraic rewrite. Write the index restriction and verify a small case directly.",
  ["A check by expansion","For ~B_2~, integrating ~1-2x^2+x^4~ gives ~1-2/3+1/5=8/15~. This independently verifies the product reduction."]);
ask("Exit · a secant difference","For ~S_n=\\int_0^{\\pi/4}\\sec^n x\\,dx~, write ~4S_5-3S_3=k\\sqrt2~. Give k.",
  a,start(5,0),2,"Use the endpoint value of the suggested product.",
  "The difference equals ~[\\tan x\\sec^3x]_0^{\\pi/4}~.",
  "This is ~(\\sqrt2)^3=2\\sqrt2~, so ~k=2~.");
ask("Exit · reverse the index","For ~D_n=\\int_0^1(1+x^2)^{-n-1}\\,dx~, find ~6D_3-5D_2~.",
  d,start(3,1),"1/8","Evaluate the boundary product at index three.",
  "The combination is ~[x(1+x^2)^{-3}]_0^1~.",
  "The lower value vanishes and the upper value is ~1/8~.");
ask("Exit · two parts at once","Let ~h=\\pi/2~ and ~C_n=\\int_0^h x^n\\cos x\\,dx~. Find k satisfying ~C_6+kC_4=h^6~.",
  c,start(6,0),30,"Use the factor from differentiating two successive powers.",
  "Two applications of parts give ~C_6=h^6-6\\cdot5C_4~.",
  "Thus the required multiplier is ~k=30~.");

export const fp2FurtherReductionsDeck=assemble(advancedLessons.find(l=>l.id==="fp2FurtherReductions")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"How can differentiating a carefully chosen product replace an entire chain of integrations by parts?",
  objective:"Derive reductions for unfamiliar integrals, justify each valid index and check the resulting values.",
  success:"I can choose a useful product and explain the effects of a nonzero endpoint, a second parts step or a shifted index.",
  codes:"9231 Further Pure Mathematics 2 · 2.4 Integration · Further reductions",
  homework:"Evaluate the fifth secant power integral from zero to a quarter pi. Find ~D_3~ for the negative powers above. Derive the reduction for ~\\int_0^1(1-x^4)^n\\,dx~.",
  examples,notes:[
    ["Hint","Differentiate the proposed product before integrating."],
    ["Collect","Express the derivative entirely in members of the original family."],
    ["Endpoints","A vanishing product for positive indices can survive at the base."],
    ["Index","Check the target multiplier before dividing."],
    ["Test","Use a small direct integral to verify the recurrence."]
  ]
});
