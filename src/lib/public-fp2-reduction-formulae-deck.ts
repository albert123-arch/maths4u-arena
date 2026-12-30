import {advancedLessons} from "./public-advanced-lessons";
import type {FP2ReductionFormulaeModel} from "./public-fp2-reduction-formulae-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2ReductionFormulaeModel>();
const a="fp2ReductionFormulaeExp",b="fp2ReductionFormulaeEndpoints",c="fp2ReductionFormulaeReverse",d="fp2ReductionFormulaeLog",e="fp2ReductionFormulaeParity";
const start=(...v:number[])=>[...v,0];

section("Derive a one-step reduction",undefined,10,[1,2,4],
  "A reduction formula connects an integral to one with a smaller index. For ~I_n=\\int_0^1x^n e^x\\,dx~, take ~u=x^n,\\ dv=e^x\\,dx~. For a positive integer n, parts gives ~I_n=[x^n e^x]_0^1-nI_{n-1}=e-nI_{n-1}~. The starting value is a separate integral.",
  ["Build upwards","Directly ~I_0=\\int_0^1e^x\\,dx=e-1~. Then ~I_1=e-(e-1)=1~ and ~I_2=e-2~. Keep e exact because later steps may cancel nearly equal quantities."]);
ask("Choose a decreasing index","To reduce ~\\int_0^1x^n e^x\\,dx~ by parts for positive integer n, which choice lowers the power directly?",
  a,start(1,0),"~u=x^n,\\ dv=e^x\\,dx~","Look for a derivative of degree one less.",
  "The derivative of ~x^n~ is ~nx^{n-1}~. Integrating the other factor leaves ~e^x~.",
  "The reduced integral therefore has exactly the required index.",["~u=e^x,\\ dv=x^n\\,dx~","~u=x^n,\\ dv=e^x\\,dx~","~u=1,\\ dv=x^ne^x\\,dx~","Integrate both factors separately"]);
ask("Check the range of validity","What is the least nonnegative integer n for which the derivation ~I_n=e-nI_{n-1}~ uses a vanishing lower endpoint for ~I_n=\\int_0^1x^ne^x\\,dx~?",
  a,start(2,0),1,"Compare the powers for zero and positive indices.",
  "For a positive integer the lower product is zero. At index zero the power is the constant 1.",
  "The first valid reduction uses ~n=1~. Compute the base separately.");
ask("Take another step","For ~I_n=\\int_0^1x^ne^x\\,dx~, write ~I_3=Ae+B~ and give integer ~A,B~.",
  a,start(3,0),[-2,6],"Use ~I_2=e-2~.",
  "Parts gives ~I_3=e-3I_2~.",
  "Expanding ~e-3(e-2)~ gives ~-2e+6~.","ordered");
ask("Use exact arithmetic","For ~I_n=\\int_0^1x^ne^x\\,dx~, write ~I_4=Ae+B~ and give integer ~A,B~.",
  a,start(4,0),[9,-24],"Use the previous index and retain e.",
  "With ~I_3=6-2e~, the next integral is ~e-4(6-2e)~.",
  "The coefficients are ~9,-24~. The result is positive as required.","ordered");
ask("Check a proposed answer","If ~I_n=\\int_0^1x^ne^x\\,dx~, which inequality holds for every integer ~n\\ge1~?",
  a,start(5,1),"~0<I_n<I_{n-1}~","Compare the two integrands at the same interior input.",
  "On ~0<x<1~, ~0<x^n<x^{n-1}~. Multiply by the positive exponential.",
  "Integrating gives the strict inequality ~0<I_n<I_{n-1}~.",["~0<I_n<I_{n-1}~","~I_n>I_{n-1}~","~I_n=I_{n-1}~","~I_n<0~"]);

section("Retain both boundaries",undefined,10,[6,7,9,10],
  "If ~J_n=\\int_1^2 x^n e^x\\,dx~, the lower product is no longer zero. For positive n, ~J_n=2^ne^2-e-nJ_{n-1}~. The factor ~2^n~ belongs only to the upper product.",
  ["A cancellation after subtraction","We have ~J_0=e^2-e~ and ~J_1=2e^2-e-(e^2-e)=e^2~. The lower terms cancel only after the reduction is used. Dropping one early gives an incorrect extra term."]);
ask("Read a boundary term","For ~J_n=\\int_1^2x^ne^x\\,dx~, what is the coefficient of e in the boundary term for ~J_3~, before reducing ~J_2~?",
  b,start(1,0),-1,"Evaluate the lower product as well as the upper one.",
  "The boundary term is ~[x^3e^x]_1^2=8e^2-e~.",
  "The coefficient is ~-1~.");
ask("A two-endpoint value","Write ~\\int_1^2 x^2e^x\\,dx=Ae^2+Be~. Give integer ~A,B~.",
  b,start(2,0),[2,-1],"First find the integral with power one.",
  "Since ~J_1=e^2~, the reduction gives ~J_2=4e^2-e-2e^2~.",
  "This simplifies to ~2e^2-e~.","ordered");
ask("Reduce a third power","If ~J_n=\\int_1^2x^ne^x\\,dx~, write ~J_3=Ae^2+Be~. Give integer ~A,B~.",
  b,start(3,0),[2,2],"Use ~J_2=2e^2-e~.",
  "We obtain ~J_3=8e^2-e-3(2e^2-e)~.",
  "Collecting gives ~2e^2+2e~.","ordered");
ask("Account for a different rate","Let ~K_n=\\int_1^2x^ne^{3x}\\,dx~. In ~K_n=[x^ne^{3x}/3]_1^2+cnK_{n-1}~ for positive n, find c.",
  b,start(4,0),"-1/3","Integrate the exponential and check the subtraction sign.",
  "Parts gives a remaining term ~-\\int_1^2 nx^{n-1}e^{3x}/3\\,dx~.",
  "That term is ~-nK_{n-1}/3~, so ~c=-1/3~.");
ask("Estimate before calculating","For ~J_n=\\int_1^2x^ne^x\\,dx~, which bounds hold for ~J_2/J_1~?",
  b,start(2,1),"Strictly between 1 and 2","Think of the extra factor x on the interior.",
  "For ~1<x<2~ we have ~xe^x<x^2e^x<2xe^x~.",
  "Integrating and dividing by positive ~J_1~ gives ~1<J_2/J_1<2~.",["Between 0 and 1","Exactly 2","Strictly between 1 and 2","Above 2"]);

section("Handle two negative signs",undefined,11,[11,12,14,15],
  "For ~R_n=\\int_0^1(1-x)^n e^{-x}\\,dx~, differentiate the power and integrate the exponential. The product of these two results is positive. Integration by parts subtracts it.",
  ["Which endpoint survives?","For ~n\\ge1~, ~[-(1-x)^ne^{-x}]_0^1=1~. Thus ~R_n=1-nR_{n-1}~. Starting with ~R_0=1-e^{-1}~ gives ~R_1=e^{-1}~ and ~R_2=1-2e^{-1}~."]);
ask("Evaluate the reversed boundary","For positive integer n, evaluate ~[-(1-x)^ne^{-x}]_0^1~.",
  c,start(1,0),1,"Calculate upper minus lower in that order.",
  "At 1 the product is zero. At zero it is ~-1~.",
  "The difference is ~0-(-1)=1~.");
ask("Determine the sign","If ~R_n=\\int_0^1(1-x)^ne^{-x}\\,dx~, find k in ~R_n=1+knR_{n-1}~ for ~n\\ge1~.",
  c,start(2,0),-1,"Use ~du=-n(1-x)^{n-1}dx~ and ~v=-e^{-x}~.",
  "The product ~v\\,du~ has positive coefficient n.",
  "Parts subtracts this product, giving ~k=-1~.");
ask("Use the reversed recurrence","For ~R_n=\\int_0^1(1-x)^ne^{-x}\\,dx~, write ~R_3=A+B/e~. Give integer ~A,B~.",
  c,start(3,0),[-2,6],"Use ~R_2=1-2/e~.",
  "The reduction yields ~R_3=1-3(1-2/e)~.",
  "Collect the terms to find ~-2+6/e~.","ordered");
ask("Relate two families","For ~I_n=\\int_0^1t^ne^t\\,dt~ and ~R_n=\\int_0^1(1-x)^ne^{-x}\\,dx~, which is the exact relation?",
  c,start(4,1),"~R_n=I_n/e~","Change to ~t=1-x~.",
  "The exponential becomes ~e^{t-1}~. The negative differential reverses the limits back to zero and one.",
  "The remaining constant is ~e^{-1}~, giving ~R_n=I_n/e~.",["~R_n=eI_n~","~R_n=I_n/e~","~R_n=-I_n/e~","~R_n=1-I_n~"]);
ask("Generalise the endpoint rule","For ~S_n=\\int_0^1(1-x)^ne^{-2x}\\,dx~, write ~S_n=A+BnS_{n-1}~ for ~n\\ge1~. Give ~A,B~.",
  c,start(5,0),["1/2","-1/2"],"The primitive of the exponential includes a factor of one half.",
  "The boundary product is ~[-(1-x)^ne^{-2x}/2]_0^1=1/2~.",
  "The remaining subtraction gives ~-nS_{n-1}/2~, hence ~A=1/2,\\ B=-1/2~.","ordered");

section("Reduce logarithmic powers",undefined,10,[16,17,19],
  "For ~L_n=\\int_1^e(\\ln x)^n\\,dx~, take the second factor to be 1. Its primitive x cancels the reciprocal from differentiating the logarithm. Remember ~(\\ln x)^n~ is a power of the logarithm.",
  ["The same rule in disguise","For ~n\\ge1~, ~L_n=[x(\\ln x)^n]_1^e-nL_{n-1}=e-nL_{n-1}~. Also ~L_0=e-1~. Alternatively ~t=\\ln x~ turns ~L_n~ into ~\\int_0^1t^ne^t\\,dt~."]);
ask("Select the correct base","Write ~L_0~ for ~L_n=\\int_1^e(\\ln x)^n\\,dx~ as ~e+k~. Find k.",
  d,start(1,0),-1,"At index zero the integrand is 1.",
  "The integral is ~[x]_1^e~.",
  "Thus ~L_0=e-1~ and ~k=-1~.");
ask("Find the first logarithmic value","Evaluate ~\\int_1^e\\ln x\\,dx~.",
  d,start(2,0),1,"Use the primitive ~x\\ln x-x~.",
  "The upper value is ~e-e=0~, while the lower value is ~-1~.",
  "Subtracting gives 1.");
ask("Identify a transformed upper bound","Under ~t=\\ln x~, what is the upper bound of ~\\int_1^{e^3}(\\ln x)^4\\,dx~ in t?",
  d,start(3,1),3,"Use the argument at the original upper limit.",
  "The substitution gives ~dx=e^t\\,dt~ and the lower bound is 0.",
  "The upper bound becomes ~\\ln(e^3)=3~.");
ask("Vary the upper endpoint","For ~M_n=\\int_1^{e^2}(\\ln x)^n\\,dx~, let ~M_3=ke^2-3M_2~. Determine k.",
  d,start(4,0),8,"Read the logarithmic power in the boundary product.",
  "The endpoint product is ~[x(\\ln x)^3]_1^{e^2}~.",
  "It equals ~e^2\\cdot2^3=8e^2~, so ~k=8~.");
ask("Include a weight","If ~N_n=\\int_1^e x(\\ln x)^n\\,dx~, find ~A,B~ in ~N_n=Ae^2+BnN_{n-1}~ for ~n\\ge1~.",
  d,start(5,1),["1/2","-1/2"],"Integrate x before differentiating the logarithmic power.",
  "The boundary product is ~[x^2(\\ln x)^n/2]_1^e=e^2/2~.",
  "Multiplying ~x^2/2~ by ~n(\\ln x)^{n-1}/x~ leaves the weight ~nx/2~, giving ~B=-1/2~.","ordered");

section("A two-step algebraic reduction",undefined,12,[21,22,24,26],
  "Let ~P_n=\\int_0^1x^n/(1+x^2)\\,dx~. For ~n\\ge2~, write ~x^n=x^{n-2}(1+x^2)-x^{n-2}~. Therefore ~P_n=1/(n-1)-P_{n-2}~. Even indices reduce to ~P_0~, odd ones to ~P_1~.",
  ["Two distinct starts","The base values are ~P_0=\\pi/4~ by inverse tangent and ~P_1=\\frac12\\ln2~ by substitution. Hence ~P_2=1-\\pi/4~ and ~P_3=1/2-\\frac12\\ln2~."]);
ask("Check the index restriction","What is the smallest allowed n in ~P_n=1/(n-1)-P_{n-2}~ if ~P_n~ is defined for nonnegative integers?",
  e,start(2,0),2,"Test the predecessor and denominator.",
  "The reduced index must satisfy ~n-2\\ge0~.",
  "This gives ~n\\ge2~, also avoiding division by zero.");
ask("Choose the base by parity","For ~P_n=\\int_0^1x^n/(1+x^2)\\,dx~, what index is reached by repeated two-step reductions starting from 7?",
  e,start(7,0),1,"Each reduction preserves parity.",
  "The sequence of indices is ~7,5,3,1~.",
  "The required base is index 1.");
ask("Use the even base","Write ~P_4=\\int_0^1x^4/(1+x^2)\\,dx=A+B\\pi~. Give rational ~A,B~.",
  e,start(4,0),["-2/3","1/4"],"Use ~P_2=1-\\pi/4~.",
  "The recurrence gives ~P_4=1/3-P_2~.",
  "Hence ~P_4=1/3-1+\\pi/4=-2/3+\\pi/4~.","ordered");
ask("Use the odd base","Write ~P_5=\\int_0^1x^5/(1+x^2)\\,dx=A+B\\ln2~. Give rational ~A,B~.",
  e,start(5,0),["-1/4","1/2"],"Use ~P_3=1/2-\\frac12\\ln2~.",
  "The reduction gives ~P_5=1/4-P_3~.",
  "Therefore ~P_5=-1/4+\\frac12\\ln2~.","ordered");
ask("A sum without either integral","If ~P_n=\\int_0^1x^n/(1+x^2)\\,dx~, find ~P_6+P_4~.",
  e,start(6,1),"1/5","Combine integrands before integrating.",
  "The numerator ~x^6+x^4=x^4(1+x^2)~ cancels the denominator.",
  "The remaining integral of ~x^4~ from zero to one equals ~1/5~.");
ask("Modify the denominator","For ~Q_n=\\int_0^1x^n/(4+x^2)\\,dx~, find k in ~Q_n=1/(n-1)+kQ_{n-2}~ for ~n\\ge2~.",
  e,start(8,0),-4,"Express the factor ~x^2~ using the whole denominator.",
  "Write ~x^n=x^{n-2}(4+x^2)-4x^{n-2}~.",
  "Division and integration leave the coefficient ~-4~.");
ask("An odd base with a scale","For ~Q_n=\\int_0^1x^n/(4+x^2)\\,dx~, write ~Q_1=\\frac12\\ln k~. Find k.",
  e,start(3,0),"5/4","Substitute ~u=4+x^2~.",
  "Then ~Q_1=\\frac12\\int_4^5du/u~.",
  "Taking the ratio of endpoints gives ~k=5/4~.");

section("Exit check",undefined,7,[28,29,30],
  "Define the index range, identify the reduction step, compute the base directly and test your answer against the positive area.",
  ["A different exponential rate","For ~T_n=\\int_0^1x^ne^{2x}\\,dx~, ~T_0=(e^2-1)/2~ and ~T_n=e^2/2-nT_{n-1}/2~ for ~n\\ge1~. Thus ~T_1=(e^2+1)/4~."]);
ask("Exit · change the rate","Write ~\\int_0^1 x^2e^{2x}\\,dx=Ae^2+B~. Give rational ~A,B~.",
  a,start(2,0),["1/4","-1/4"],"Use the preceding value ~T_1=(e^2+1)/4~.",
  "Parts gives ~T_2=e^2/2-T_1~.",
  "Thus ~T_2=e^2/4-1/4~.","ordered");
ask("Exit · a logarithmic power","For ~L_n=\\int_1^e(\\ln x)^n\\,dx~, write ~L_2=e+k~. Find k.",
  d,start(2,0),-2,"Evaluate the first integral or use its known value.",
  "Since ~L_1=1~, parts gives ~L_2=e-2L_1~.",
  "The requested constant is ~-2~.");
ask("Exit · check the parity","For ~P_n=\\int_0^1x^n/(1+x^2)\\,dx~, calculate ~P_7+P_5~.",
  e,start(5,1),"1/6","Look for an exact factor in the combined numerator.",
  "We obtain ~x^5(1+x^2)/(1+x^2)=x^5~.",
  "The integral is ~[x^6/6]_0^1=1/6~.");

export const fp2ReductionFormulaeDeck=assemble(advancedLessons.find(l=>l.id==="fp2ReductionFormulae")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"Why can two families with different integrands have exactly the same values for every index?",
  objective:"Derive a reduction from parts or algebra, account for both endpoints and use the correct starting integral.",
  success:"I can justify the index range, the step and the base before evaluating a definite integral.",
  codes:"9231 Further Pure Mathematics 2 · 2.4 Integration · Reduction formulae",
  homework:"Find the exact value of ~\\int_0^1x^5e^x\\,dx~. Derive a reduction for ~\\int_1^e x^2(\\ln x)^n\\,dx~. Calculate ~\\int_0^1x^6/(1+x^2)\\,dx~ using the even base.",
  examples,notes:[
    ["Choice","Differentiate the factor whose index should decrease."],
    ["Endpoints","Evaluate the entire boundary product at both ends."],
    ["Range","State when the smaller index and every division are valid."],
    ["Parity","A step of two usually requires two different starting values."],
    ["Check","Keep exact constants and use integral bounds to check the sign."]
  ]
});
