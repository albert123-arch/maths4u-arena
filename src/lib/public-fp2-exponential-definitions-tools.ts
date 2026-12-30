import type {Activity} from "./public-activities";
import {hyper,logStep,operator,ratio,type Hyperbolic} from "./public-fp2-hyperbolic";
import {sketch} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2HyperbolicDefinitionsModel="fp2HalfSum"|"fp2BasicRatio"|"fp2BasicPole"|"fp2BasicSum"|"fp2BasicSquare";
export function definitionTrial(model:FP2HyperbolicDefinitionsModel,values:number[]):ProofTrial{
  const [i,j]=values,{x,z,p,q,exact}=logStep(i);
  const guide="Move the index to set z = exp(x). Zero gives 1. Steps to the right give 2, 3 and so on. Steps to the left give their reciprocals. ";
  const left="z = "+z;
  if(model==="fp2BasicSquare"||model==="fp2BasicSum"){
    const square=model==="fp2BasicSquare",d=(j?-1:1)*(square?2:1);
    const row=(n:number):[string,string,string]=>{
      const {p,q,z}=logStep(n);
      return [z,ratio(q,p),ratio((j?q:p)**Math.abs(d),(j?p:q)**Math.abs(d))];
    };
    const result=row(i)[2],at=(x:number)=>Math.exp(d*x);
    return {title:square?"A hidden square":"What survives cancellation?",
      formula:square?(j?"\\frac{1-\\tanh x}{1+\\tanh x}":"\\frac{1+\\tanh x}{1-\\tanh x}"):"\\cosh x"+(j?"-":"+")+"\\sinh x",
      guide:guide+(square?"The solid curve is the quotient. The dotted comparison is exp(x). Compare exact values, then invert the quotient.":"Follow the marked point on the solid curve. Change the sign between the functions and compare values at the same input."),
      hint:square?"Multiply both numerator and denominator by cosh x. The new numerator and denominator are reciprocal exponentials.":"Expand both definitions. One pair of terms cancels and the other pair adds to twice a single exponential.",
      bridge:square?(j?"e^{-x}/e^x=e^{-2x}":"e^x/e^{-x}=e^{2x}"):(j?"\\cosh x-\\sinh x=e^{-x}":"\\cosh x+\\sinh x=e^x"),
      panel:sketch(at,{probe:x,xStep:square?.25:.5,yStep:square?2:1,compare:square?Math.exp:undefined}),
      caption:left+" gives "+result,report:left+". Result "+result+".",
      table:valuesTable("Match exact values",["z","1/z","Result"],[i-1,i,i+1].map(row))};
  }
  const half=model==="fp2HalfSum",pole=model==="fp2BasicPole";
  const f:Hyperbolic=half?(j?"cosh":"sinh"):pole?(j?"coth":"cosech"):(j?"sech":"tanh");
  const rules={
    sinh:"\\frac{z-z^{-1}}{2}",cosh:"\\frac{z+z^{-1}}{2}",
    tanh:"\\frac{z^2-1}{z^2+1}",sech:"\\frac{2z}{z^2+1}",
    coth:"\\frac{z^2+1}{z^2-1}",cosech:"\\frac{2z}{z^2-1}"
  };
  const result=exact[f],at=hyper[f];
  return {title:half?"Two exponentials, one value":pole?"Where is the missing point?":"Dividing by cosh",
    formula:operator(f)+" x="+rules[f],
    guide:guide+(half?"Compare the marked values of sinh and cosh.":"Check the marked value, then examine the slice at x = 0."),
    hint:half?"At a negative argument z and its reciprocal exchange places. Only the half difference changes sign.":pole?"The factor z² − 1 vanishes at z = 1 for positive z. This is x = 0. There is no point on the curve there.":"Since z is positive, z² + 1 never vanishes. The value at z = 1 depends on the numerator.",
    bridge:half?"z="+p+"/"+q+",\\quad z^{-1}="+q+"/"+p:pole?"z^2-1\\ne0\\iff x\\ne0":"z^2+1>0",
    panel:sketch(at,{probe:x,xStep:.5,yStep:half?.5:pole?1:.25,poles:pole?[0]:[]}),
    caption:left+" gives "+result,report:left+". "+f+" x: "+result+".",
    table:valuesTable("Exact values on adjacent steps",["z","1/z",f+" x"],[i-1,i,i+1].map(n=>{
      const v=logStep(n);return [v.z,ratio(v.q,v.p),v.exact[f]];
    }))};
}
function lab(key:FP2HyperbolicDefinitionsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>definitionTrial(key,v).report};
}
export const fp2HyperbolicDefinitionsLabs:Record<FP2HyperbolicDefinitionsModel,Activity>={
  fp2HalfSum:lab("fp2HalfSum","Half the sum or difference",[["index",-4,4,1],["Use the half sum",0,1,1],["View",0,2,1]],[
    "Set the value of the exponential.","Compare opposite inputs.","Check the exact fractions."
  ]),
  fp2BasicRatio:lab("fp2BasicRatio","Divide by the half sum",[["index",-4,4,1],["Replace tanh by sech",0,1,1],["View",0,2,1]],[
    "Follow the ratio.","Switch to the reciprocal of cosh.","Check the value at zero."
  ]),
  fp2BasicPole:lab("fp2BasicPole","When division fails",[["index",-4,4,1],["Replace cosech by coth",0,1,1],["View",0,2,1]],[
    "Approach zero.","Locate the excluded input.","Compare both sides of the pole."
  ]),
  fp2BasicSum:lab("fp2BasicSum","Rebuild an exponential",[["index",-4,4,1],["Subtract instead",0,1,1],["View",0,2,1]],[
    "Add the two definitions.","Identify the exponential left over.","Repeat with a difference."
  ]),
  fp2BasicSquare:lab("fp2BasicSquare","A ratio that becomes a square",[["index",-2,2,1],["Invert the quotient",0,1,1],["View",0,2,1]],[
    "Start from the value of tanh.","Build a ratio using one plus and one minus.","Compare with a squared exponential."
  ])
};
export const isFP2HyperbolicDefinitionsModel=(key:string):key is FP2HyperbolicDefinitionsModel=>Object.hasOwn(fp2HyperbolicDefinitionsLabs,key);
