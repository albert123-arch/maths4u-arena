import {advancedLessons} from "./public-advanced-lessons";
import type {FP2TrigReductionsModel} from "./public-fp2-trigonometric-reductions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2TrigReductionsModel>();
const a="fp2TrigReductionsSine",b="fp2TrigReductionsCosine",c="fp2TrigReductionsTangent",d="fp2TrigReductionsSinh",e="fp2TrigReductionsCosh";
const start=(...v:number[])=>[...v,0];

section("Derive a sine-power reduction",undefined,10,[1,2,4],
  "Let ~S_n=\\int_0^{\\pi/2}\\sin^n x\\,dx~. For integer ~n\\ge2~ take ~u=\\sin^{n-1}x,\\ dv=\\sin x\\,dx~. Then ~S_n=[-\\sin^{n-1}x\\cos x]_0^{\\pi/2}+(n-1)\\int_0^{\\pi/2}\\sin^{n-2}x\\cos^2x\\,dx~. Both endpoint terms vanish.",
  ["Collect the returned integral","Replace ~\\cos^2x~ by ~1-\\sin^2x~ to get ~S_n=(n-1)(S_{n-2}-S_n)~. Hence ~nS_n=(n-1)S_{n-2}~. With ~S_0=\\pi/2,\\ S_1=1~, this gives ~S_4=(3/4)(1/2)(\\pi/2)=3\\pi/16~."]);
ask("Test the lower endpoint","For which least positive integer n do both endpoint values of ~-\\sin^{n-1}x\\cos x~ vanish over ~[0,\\pi/2]~?",
  a,start(2,0),2,"Check the sine exponent at zero.",
  "At the upper endpoint cosine is zero. At the lower endpoint sine must occur to a positive power.",
  "We need ~n-1>0~, so the smallest integer is 2.");
ask("Recover the multiplier","For ~S_n=\\int_0^{\\pi/2}\\sin^n x\\,dx~, find ~S_7/S_5~.",
  a,start(3,0),"6/7","Substitute the target index into the collected form.",
  "For ~n\\ge2~, ~nS_n=(n-1)S_{n-2}~.",
  "Thus ~7S_7=6S_5~, yielding ~6/7~.");
ask("Use the odd base","Calculate ~\\int_0^{\\pi/2}\\sin^5x\\,dx~.",
  a,start(5,0),"8/15","Start from the integral of sine to the first power.",
  "Since ~S_1=1~, ~S_3=(2/3)S_1=2/3~.",
  "Then ~S_5=(4/5)S_3=8/15~.");
ask("Use the even base","Find rational k if ~\\int_0^{\\pi/2}\\sin^6x\\,dx=k\\pi~.",
  a,start(6,0),"5/32","Use the zero index and retain the factor of pi.",
  "The reduction gives ~S_6=(5/6)(3/4)(1/2)S_0~.",
  "As ~S_0=\\pi/2~, the result is ~5\\pi/32~.");
ask("Compare adjacent indices","Which ordering holds for ~S_n=\\int_0^{\\pi/2}\\sin^n x\\,dx~?",
  a,start(8,1),"~S_6>S_7>S_8~","Use the integrands without reducing the powers.",
  "At interior points ~0<\\sin x<1~. Increasing the exponent strictly decreases the value.",
  "Integration gives ~S_6>S_7>S_8~ even though the recurrence skips an index.",["~S_6>S_7>S_8~","~S_6<S_7<S_8~","~S_6=S_8~","~S_7>S_6>S_8~"]);

section("A boundary that survives",undefined,10,[6,7,9,10],
  "Let ~C_n=\\int_0^{\\pi/3}\\cos^n x\\,dx~. For ~n\\ge2~, parts with ~dv=\\cos x\\,dx~ gives ~C_n=[\\sin x\\cos^{n-1}x]_0^{\\pi/3}+(n-1)(C_{n-2}-C_n)~. Here the upper product is nonzero.",
  ["A shorter interval","At ~\\pi/3~ the product is ~(\\sqrt3/2)(1/2)^{n-1}=\\sqrt3/2^n~. Thus ~nC_n=\\sqrt3/2^n+(n-1)C_{n-2}~. Since ~C_0=\\pi/3~, ~C_2=\\sqrt3/8+\\pi/6~."]);
ask("Evaluate before dividing","For ~C_n=\\int_0^{\\pi/3}\\cos^n x\\,dx~, find rational k if the boundary product ~[\\sin x\\cos^3x]_0^{\\pi/3}=k\\sqrt3~.",
  b,start(2,0),"1/16","The product itself has no index divisor yet.",
  "The lower endpoint gives zero. The upper value is ~(\\sqrt3/2)(1/2)^3~.",
  "This equals ~\\sqrt3/16~, giving ~k=1/16~.");
ask("Reduce an odd power","Write ~\\int_0^{\\pi/3}\\cos^3x\\,dx=k\\sqrt3~. Find rational k.",
  b,start(3,0),"3/8","Determine the base integral ~C_1~.",
  "We have ~C_1=\\sqrt3/2~ and ~3C_3=\\sqrt3/8+2C_1~.",
  "Thus ~3C_3=9\\sqrt3/8~ and ~k=3/8~.");
ask("Retain two exact parts","Write ~\\int_0^{\\pi/3}\\cos^4x\\,dx=A\\pi+B\\sqrt3~. Find rational ~A,B~.",
  b,start(4,0),["1/8","7/64"],"Keep the upper product in the recurrence.",
  "Here ~4C_4=\\sqrt3/16+3(\\pi/6+\\sqrt3/8)~.",
  "Collect before dividing by 4 to get ~C_4=\\pi/8+7\\sqrt3/64~.","ordered");
ask("Change the upper angle","For ~D_n=\\int_0^{\\pi/4}\\cos^n x\\,dx~, write ~4D_4=k+3D_2~. Give k.",
  b,start(5,0),"1/4","At the upper end sine and cosine coincide.",
  "The boundary product for index four is ~\\sin(\\pi/4)\\cos^3(\\pi/4)~.",
  "This is ~(1/\\sqrt2)^4=1/4~.");
ask("Restore the full quarter period","Find rational k in ~\\int_0^{\\pi/2}\\cos^4x\\,dx=k\\pi~.",
  b,start(6,1),"3/16","Use complementary angles or evaluate the endpoint products.",
  "For these limits both endpoint products vanish and the even base is ~\\pi/2~.",
  "Thus the integral equals ~(3/4)(1/2)(\\pi/2)=3\\pi/16~.");

section("Remove a tangent square",undefined,11,[11,12,14,15],
  "For ~T_n=\\int_0^{\\pi/4}\\tan^n x\\,dx~, split ~\\tan^2x=\\sec^2x-1~. The first integral contains ~\\sec^2x\\,dx~, the differential of tangent. No integration by parts is needed.",
  ["The two base values","For ~n\\ge2~, ~T_n=[\\tan^{n-1}x/(n-1)]_0^{\\pi/4}-T_{n-2}=1/(n-1)-T_{n-2}~. We have ~T_0=\\pi/4~ and ~T_1=[-\\ln(\\cos x)]_0^{\\pi/4}=\\frac12\\ln2~."]);
ask("Choose the useful factor","Which replacement drops the exponent of ~\\tan^n x~ by two and introduces the derivative of tangent?",
  c,start(2,0),"~\\tan^2x=\\sec^2x-1~","Use the identity derived from the circular unit relation.",
  "Divide ~\\sin^2x+\\cos^2x=1~ by ~\\cos^2x~.",
  "This gives ~\\tan^2x=\\sec^2x-1~, with ~\\sec^2x~ the required derivative.",["~\\tan^2x=1-\\sec^2x~","~\\tan^2x=\\sec^2x-1~","~\\tan^2x=\\sec^2x+1~","~\\tan^2x=1-\\cos^2x~"]);
ask("Combine two areas","For ~T_n=\\int_0^{\\pi/4}\\tan^n x\\,dx~, evaluate ~T_5+T_3~.",
  c,start(3,0),"1/4","Combine integrands.",
  "The sum has integrand ~\\tan^3x\\sec^2x~.",
  "With ~u=\\tan x~, integrate ~u^3~ from 0 to 1 to obtain ~1/4~.");
ask("Compute an even tangent power","Write ~\\int_0^{\\pi/4}\\tan^4x\\,dx=A+B\\pi~. Find rational ~A,B~.",
  c,start(4,0),["-2/3","1/4"],"Start from ~T_0=\\pi/4~.",
  "We have ~T_2=1-\\pi/4~ and ~T_4=1/3-T_2~.",
  "This gives ~T_4=-2/3+\\pi/4~.","ordered");
ask("Compute an odd tangent power","Write ~\\int_0^{\\pi/4}\\tan^5x\\,dx=A+B\\ln2~. Give rational ~A,B~ in order.",
  c,start(5,0),["-1/4","1/2"],"Use the logarithmic base.",
  "The recurrence gives ~T_3=1/2-\\frac12\\ln2~.",
  "Hence ~T_5=1/4-T_3=-1/4+\\frac12\\ln2~.","ordered");
ask("A different endpoint height","For ~U_n=\\int_0^{\\tan^{-1}2}\\tan^n x\\,dx~, find ~U_4+U_2~.",
  c,start(7,1),"8/3","The upper tangent is now two.",
  "The sum becomes ~\\int_0^{\\tan^{-1}2}\\tan^2x\\sec^2x\\,dx~.",
  "The substitution ~u=\\tan x~ gives ~[u^3/3]_0^2=8/3~.");

section("Hyperbolic sine powers",undefined,10,[16,17,19],
  "Define ~H_n=\\int_0^{\\ln2}\\sinh^n x\\,dx~. With ~u=\\sinh^{n-1}x~ and ~dv=\\sinh x\\,dx~, the primitive is positive hyperbolic cosine. Replace ~\\cosh^2x~ by ~1+\\sinh^2x~.",
  ["A sign after collecting","For ~n\\ge2~, ~H_n=[\\sinh^{n-1}x\\cosh x]_0^{\\ln2}-(n-1)(H_{n-2}+H_n)~. Hence ~nH_n=\\frac54(\\frac34)^{n-1}-(n-1)H_{n-2}~. The two starting values are ~H_0=\\ln2~ and ~H_1=1/4~."]);
ask("Find the endpoint product","For ~H_2=\\int_0^{\\ln2}\\sinh^2x\\,dx~, evaluate ~[\\sinh x\\cosh x]_0^{\\ln2}~.",
  d,start(2,0),"15/16","Compute both hyperbolic values from exponentials.",
  "They are ~3/4~ and ~5/4~ at the upper limit, while the lower product is zero.",
  "Their product is ~15/16~.");
ask("Check the sign of the lower power","Write ~3H_3=45/64+kH_1~ for ~H_n=\\int_0^{\\ln2}\\sinh^n x\\,dx~. Find k.",
  d,start(3,0),-2,"Insert the hyperbolic identity after parts.",
  "The equation is ~H_3=45/64-2(H_1+H_3)~.",
  "Collecting gives ~3H_3=45/64-2H_1~, so ~k=-2~.");
ask("Retain the logarithmic base","Write ~H_2=\\int_0^{\\ln2}\\sinh^2x\\,dx=A+B\\ln2~. Give rational ~A,B~.",
  d,start(4,0),["15/32","-1/2"],"Use the recurrence at index two.",
  "We have ~2H_2=15/16-H_0~ and ~H_0=\\ln2~.",
  "Division by 2 yields ~15/32-\\frac12\\ln2~.","ordered");
ask("A higher hyperbolic power","Find rational ~A,B~ if ~H_4=\\int_0^{\\ln2}\\sinh^4x\\,dx=A+B\\ln2~.",
  d,start(4,1),["-225/1024","3/8"],"The upper term before dividing is ~135/256~.",
  "The relation is ~4H_4=135/256-3(15/32-\\frac12\\ln2)~.",
  "Combining gives ~4H_4=-225/256+\\frac32\\ln2~, so ~A=-225/1024,\\ B=3/8~.","ordered");
ask("Check the effect of the interval","Which is true for ~H_n=\\int_0^{\\ln2}\\sinh^n x\\,dx~ with positive integer n?",
  d,start(6,0),"~H_{n+1}<H_n~","Compare the maximum height of hyperbolic sine with one.",
  "The height increases from zero to ~3/4~.",
  "Inside the interval a further power decreases the positive integrand, so ~H_{n+1}<H_n~.",["~H_{n+1}>H_n~","~H_{n+1}<H_n~","~H_{n+1}=H_n~","~H_n<0~"]);

section("Hyperbolic cosine powers",undefined,12,[21,22,24,26],
  "For ~K_n=\\int_0^{\\ln2}\\cosh^n x\\,dx~, integrate one cosine factor. Parts leaves a square of hyperbolic sine. Since ~\\sinh^2x=\\cosh^2x-1~, the lower-index integral now has a positive coefficient.",
  ["A parallel derivation","For ~n\\ge2~, ~K_n=[\\sinh x\\cosh^{n-1}x]_0^{\\ln2}-(n-1)(K_n-K_{n-2})~. Thus ~nK_n=\\frac34(\\frac54)^{n-1}+(n-1)K_{n-2}~. The base values are ~K_0=\\ln2,\\ K_1=3/4~."]);
ask("Calculate an even value","For ~K_2=\\int_0^{\\ln2}\\cosh^2x\\,dx=A+B\\ln2~, find rational ~A,B~.",
  e,start(2,0),["15/32","1/2"],"Keep the positive sign on the zero-index integral.",
  "The boundary product gives ~15/16~, so ~2K_2=15/16+\\ln2~.",
  "Divide by 2 to get ~15/32+\\frac12\\ln2~.","ordered");
ask("An odd hyperbolic base","Evaluate ~\\int_0^{\\ln2}\\cosh^3x\\,dx~ by reduction.",
  e,start(3,0),"57/64","Use ~K_1=3/4~.",
  "The recurrence gives ~3K_3=(3/4)(5/4)^2+2(3/4)=171/64~.",
  "Divide by 3 to obtain ~57/64~.");
ask("Collect the fourth power","Write ~K_4=\\int_0^{\\ln2}\\cosh^4x\\,dx=A+B\\ln2~. Give rational ~A,B~.",
  e,start(4,0),["735/1024","3/8"],"Use the second-power result.",
  "We have ~4K_4=375/256+3(15/32+\\frac12\\ln2)~.",
  "The right side is ~735/256+\\frac32\\ln2~, giving ~A=735/1024,\\ B=3/8~.","ordered");
ask("Cross-check two families","Find ~\\int_0^{\\ln2}(\\cosh^4x-\\sinh^4x)\\,dx~.",
  e,start(5,1),"15/16","Factor the difference of squares before integrating.",
  "The product is ~(\\cosh^2x-\\sinh^2x)(\\cosh^2x+\\sinh^2x)=\\cosh(2x)~.",
  "The integral is ~\\frac12\\sinh(\\ln4)=15/16~. The logarithmic terms cancel.");
ask("A comparison without reduction","For ~K_n=\\int_0^{\\ln2}\\cosh^n x\\,dx~, which is correct?",
  e,start(6,0),"~K_6>K_4~","Check the interior values of the base function.",
  "For ~x>0~, ~\\cosh x>1~.",
  "Increasing the power raises all interior heights, so ~K_6>K_4~.",["~K_6>K_4~","~K_6=K_4~","~K_6<K_4~","~K_6<0~"]);
ask("Extract a boundary term","For ~K_n=\\int_0^{\\ln2}\\cosh^n x\\,dx~, find ~5K_5-4K_3~.",
  e,start(7,0),"1875/1024","Collect the recurrence without evaluating either integral separately.",
  "The required difference is the endpoint term ~\\sinh(\\ln2)\\cosh^4(\\ln2)~.",
  "This equals ~(3/4)(5/4)^4=1875/1024~.");
ask("A direct substitution check","Evaluate ~\\int_0^{\\ln2}\\sinh x\\cosh^3x\\,dx~.",
  e,start(5,0),"369/1024","A matching differential is already present.",
  "With ~u=\\cosh x~, the integral becomes ~\\int_1^{5/4}u^3\\,du~.",
  "Thus the value is ~((5/4)^4-1)/4=369/1024~.");

section("Exit check",undefined,7,[28,29,30],
  "Choose parts or an identity, evaluate the endpoint product, then check the sign of the lower-index term and the parity of the required base.",
  ["A general short interval","For ~A_n=\\int_0^b\\sin^n x\\,dx~ and ~n\\ge2~, ~nA_n=-\\sin^{n-1}b\\cos b+(n-1)A_{n-2}~. At ~b=\\pi/4~ this gives ~2A_2=-1/2+\\pi/4~, so ~A_2=\\pi/8-1/4~."]);
ask("Exit · an odd index","Evaluate ~\\int_0^{\\pi/2}\\sin^7x\\,dx~.",
  a,start(7,0),"16/35","Use the odd base.",
  "The successive factors give ~(6/7)(4/5)(2/3)S_1~.",
  "Since ~S_1=1~, the value is ~16/35~.");
ask("Exit · a tangent combination","For ~T_n=\\int_0^{\\pi/4}\\tan^n x\\,dx~, calculate ~T_8+T_6~.",
  c,start(8,0),"1/7","Combine the two powers with a secant square.",
  "The integral becomes ~\\int_0^{\\pi/4}\\tan^6x\\sec^2x\\,dx~.",
  "Using tangent as the variable gives ~[u^7/7]_0^1=1/7~.");
ask("Exit · a new upper limit","For ~V_n=\\int_0^{\\ln3}\\sinh^n x\\,dx~, evaluate ~3V_3+2V_1~.",
  d,start(3,1),"80/27","This combination is a boundary product.",
  "The reduction gives ~3V_3+2V_1=\\sinh^2(\\ln3)\\cosh(\\ln3)~.",
  "The result is ~(4/3)^2(5/3)=80/27~.");

export const fp2TrigReductionsDeck=assemble(advancedLessons.find(l=>l.id==="fp2TrigReductions")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Why does lowering a power sometimes add the earlier area and sometimes subtract it?",
  objective:"Derive circular and hyperbolic power reductions, justify each boundary term and evaluate exact combinations.",
  success:"I can reconstruct the sign from the identity and check the order of areas against the graph.",
  codes:"9231 Further Pure Mathematics 2 · 2.4 Integration · Trigonometric and hyperbolic reductions",
  homework:"Evaluate the eighth sine power from zero to half pi. Find the sixth tangent power integral from zero to a quarter pi. Derive a reduction for hyperbolic cosine powers from zero to the natural logarithm of three.",
  examples,notes:[
    ["Sine","At a quarter period both endpoint products vanish for ~n\\ge2~."],
    ["Short interval","Keep the trigonometric boundary product until you substitute the actual limits."],
    ["Tangent","Use ~\\tan^2x=\\sec^2x-1~."],
    ["Hyperbolic powers","Check the sign using ~\\cosh^2x-\\sinh^2x=1~."],
    ["Parity","Repeated steps of two lead to the zero or first power."]
  ]
});
