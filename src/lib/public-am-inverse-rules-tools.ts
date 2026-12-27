import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmInverseRulesModel="amUndoLine"|"amSolveForInput"|"amSwapGaps"|"amFractionInverse"|"amTestReverse";
const slopes=[2,3,4,-2,-3],factors=[2,3,6,-2,-3,-6];
const signed=(n:number)=>String(n).replace("-","−");
const shift=(n:number)=>!n?"":(n<0?" − ":" + ")+Math.abs(n);
const line=(a:number,b:number)=>a?(a===1?"":a===-1?"−":signed(a))+"x"+shift(b):signed(b);
const divided=(a:number,b:number,c:number)=>"("+line(a,b)+")/"+signed(c);
const value=(p:number,q:number)=>ratioLabel(p,q).replace("-","−");
const rec=(a:number,h:number,k:number)=>signed(a)+"/(x"+shift(-h)+")"+shift(k);
export const inputProbe=(x:number,graph:boolean)=>Math.max(-4,Math.min(4,Math.round((x-220)/(graph?33:42))));

export function inverseRuleTrial(model:AmInverseRulesModel,v:number[]){
  const [i,j,k,m]=v,view=v.at(-1)!;
  const fraction=model==="amFractionInverse",solve=model==="amSolveForInput",test=model==="amTestReverse";
  if(fraction||model==="amSwapGaps"){
    const a=factors[i],h=j,reverse=!!v[4],gap=reverse?k:h,miss=reverse?h:k;
    const numerator=a-k*h,rule=fraction?"("+line(k,numerator)+")/(x"+shift(-h)+")":rec(a,h,k);
    const inverse=fraction?"("+line(h,numerator)+")/(x"+shift(-k)+")":rec(a,k,h);
    const header=(reverse?"f⁻¹(x) = "+inverse:"f(x) = "+rule);
    const f=(x:number)=>x===gap?null:a/(x-gap)+miss;
    const y=f(m),answer=y===null?"undefined":value(a+miss*(m-gap),m-gap);
    const note="x = "+signed(m)+" · "+(y===null?"excluded input":"y = "+answer);
    const detail="x ≠ "+signed(gap)+" · y ≠ "+signed(miss);
    const steps=fraction?["y(x"+shift(-h)+") = "+line(k,numerator),"x(y"+shift(-k)+") = "+line(h,numerator).replace("x","y")]:
      ["y"+shift(-k)+" = "+signed(a)+"/(x"+shift(-h)+")","(x"+shift(-h)+")(y"+shift(-k)+") = "+signed(a)];
    const explain=fraction?"Multiply by the denominator, collect both terms containing x on the same side and factor x. Check which value makes the new denominator zero.":
      "The product of the two differences is fixed and non-zero. Neither difference can be zero. Reversing the relation swaps the excluded input and the missing height.";
    const report=header+". "+detail+". "+note+". Inverse rule "+inverse+".";
    return {kind:"graph" as const,fraction,view,reverse,a,h,k,gap,miss,x:m,f,y,steps,header,note,detail,rule,inverse,explain,report};
  }
  const a=slopes[i],b=j,d=solve?k:1;
  const reverse=solve||!!m,x=solve?m:k;
  const rule=solve?divided(a,b,d):line(a,b);
  const candidate=test?v[4]:0;
  const inverse=divided(d,-b,a);
  const guess=[inverse,divided(-1,b,a),signed(a)+"(x"+shift(-b)+")"][candidate];
  const header="f(x) = "+rule;
  if(test){
    const middle=reverse?candidate===2?signed(a*(x-b)):value((x-b)*(candidate===1?-1:1),a):signed(a*x+b);
    const y=reverse?b+(x-b)*(candidate===2?a*a:candidate===1?-1:1):x*(candidate===2?a*a:candidate===1?-1:1);
    const order=reverse?"f(g(x))":"g(f(x))",note=order+" = "+signed(y);
    const detail=y!==x?"Fails at this input":candidate===0?"Both orders give x":"This input alone works";
    const explain=candidate===0?"Substitute each rule into the other. The translation and multiplication cancel in both orders for every input.":
      "One matching value cannot establish an identity. Move the input away from the matching point to find a contradiction.";
    const report=header+". g(x) = "+guess+". Input "+signed(x)+". "+note+". "+detail+". "+(candidate===0?"Inverse confirmed.":"Wrong candidate.");
    return {kind:"test" as const,view,x,y,reverse,order,middle,guess,header,detail,note,explain,report};
  }
  const first=solve?d*x:reverse?x-b:a*x;
  const answer=reverse?value(d*x-b,a):signed(first+b);
  const steps=solve?["y = "+rule,signed(d)+"y = "+line(a,b),signed(a)+"x = "+line(d,-b).replace("x","y")]:
    ["y = "+rule,signed(a)+"x = y"+shift(-b)];
  const labels=solve?["× "+d,shift(-b).trim()||"+ 0","÷ "+signed(a)]:
    reverse?[shift(-b).trim()||"+ 0","÷ "+signed(a)]:["× "+signed(a),shift(b).trim()||"+ 0"];
  const flow=[signed(x),signed(first),...(solve?[signed(first-b)]:[]),answer];
  const note=(reverse?"f⁻¹(":"f(")+signed(x)+") = "+answer,detail="f⁻¹(x) = "+inverse;
  const explain=solve?"Clear the constant denominator first. Isolate the input term and divide by its signed coefficient. Rename the variable only after rearranging.":
    "Undo the last operation first. Subtract the signed constant and then divide by the signed multiplier.";
  const report=header+". "+note+". "+detail+".";
  return {kind:"line" as const,solve,view,reverse,x,a,b,d,labels,flow,steps,answer,header,detail,note,explain,report};
}
const field=(name:string,lo:number,hi:number):Limit=>[name,lo,hi,1];
const view=field("View",0,2),probe=field("Input",-4,4),reverse=field("Start with inverse",0,1);
const affine=[field("Multiplier card",0,4),field("Constant",-4,4)];
const fractionFields=[field("Numerator card",0,5),field("Original gap",-2,2),field("Missing height",-2,2),probe,reverse,view];
export const amInverseRulesLabs:Record<AmInverseRulesModel,Activity>={
  amUndoLine:{
    title:"Reverse two operations",fields:[...affine,probe,reverse,view],
    guide:["Drag the input along the scale. Track the multiplication and addition in order.",
      "Reverse the machine and use the original output as input when it is on the scale.",
      "Choose a negative multiplier. Explain both signs in the inverse."],
    result:v=>inverseRuleTrial("amUndoLine",v).report
  },
  amSolveForInput:{
    title:"Isolate the original input",fields:[...affine,field("Denominator",2,4),probe,view],
    guide:["Choose the value you want the original function to return. Predict the first step of the inverse.",
      "Follow the numbers and use Explain to read the same operations algebraically.",
      "Change the denominator while keeping the other values fixed. Test the recovered input in the original function."],
    result:v=>inverseRuleTrial("amSolveForInput",v).report
  },
  amSwapGaps:{
    title:"Swap the missing coordinates",fields:fractionFields,
    guide:["Drag across the two branches. Test the missing input exactly.",
      "Show the inverse. Track the two dashed lines and find the new excluded value.",
      "Set the gap and the missing height equal. Compare the two graphs."],
    result:v=>inverseRuleTrial("amSwapGaps",v).report
  },
  amFractionInverse:{
    title:"Collect the two input terms",fields:fractionFields,
    guide:["Identify the excluded input in the fraction. Find the height that is never reached.",
      "Choose Explain. Multiply by the denominator and put both terms containing the input together.",
      "Switch to the inverse graph. Check a value and the two exclusions by substitution."],
    result:v=>inverseRuleTrial("amFractionInverse",v).report
  },
  amTestReverse:{
    title:"Challenge a proposed inverse",fields:[...affine,probe,field("Reverse order",0,1),field("Candidate",0,2),view],
    guide:["Choose a candidate g. Test whether the final value equals your initial input.",
      "Swap order and try another input. A single successful trial may be misleading.",
      "Use substitution to decide whether both compositions equal x for every allowed input."],
    result:v=>inverseRuleTrial("amTestReverse",v).report
  }
};
export const isAmInverseRulesModel=(key:string):key is AmInverseRulesModel=>Object.hasOwn(amInverseRulesLabs,key);
