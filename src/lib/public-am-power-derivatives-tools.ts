import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {highestFactor} from "./public-equivalent-tools";
import {value} from "./public-fractions-tools";
import {decimal,expression} from "./public-am-derived-function-tools";

export type AmPowerDerivativesModel="amBringPower"|"amCollectSlopes"|"amInversePowers"|"amRootPowers"|"amMatchSlope";
const fractions=[[1,2],[3,2],[5,2],[-1,2],[1,3],[2,3],[4,3],[-2,3],[-1,3],[5,3]] as const;
export function rationalPower(x:number,p:number,q:number){
  if(!Number.isInteger(p)||!Number.isInteger(q)||q<=0)throw new RangeError("Use an integer numerator and a positive integer denominator.");
  const h=highestFactor(Math.abs(p),q);
  p/=h;q/=h;
  if(!p)return 1;
  if((x===0&&p<0)||(x<0&&q%2===0))return null;
  return (x<0&&p%2!==0?-1:1)*Math.abs(x)**(p/q);
}

export function powerTerm(a:number,p:number,q:number){
  const common=highestFactor(Math.abs(p),q);
  p/=common;q/=common;
  const factor=value(a*p,q),index=value(p-q,q);
  const read=(x:number)=>{
    const y=rationalPower(x,p,q);
    if(y===null)return {y:null,m:null,note:"Outside the domain"};
    if(p===0)return {y:a,m:0,note:""};
    if(x===0&&q%2===0)return {y:0,m:null,note:"Endpoint · no two-sided derivative"};
    const reduced=rationalPower(x,p-q,q);
    if(reduced===null)return {y:0,m:null,note:"No finite gradient"};
    return {y:a*y,m:a*p/q*reduced,note:""};
  };
  return {factor,index,read};
}
const tex=(n:string)=>n.replace(/^(-?)(\d+)\/(\d+)$/,"$1\\frac{$2}{$3}");
function term(a:string,n:string){
  if(a==="0"||n==="0")return tex(a);
  return (a==="1"?"":a==="-1"?"-":tex(a))+"x"+(n==="1"?"":"^{"+tex(n)+"}");
}

export function powerTrial(model:AmPowerDerivativesModel,v:number[]){
  const [x,a,b,c,k]=v,view=v[v.length-1];
  if(model==="amCollectSlopes"){
    const parts=[3*a*x*x,2*b*x,c,0],m=parts.reduce((sum,t)=>sum+t,0);
    const title="y = "+expression([a,b,c,k]);
    const report="Contributions "+parts.map(decimal).join(", ")+" · total gradient "+decimal(m);
    const formula=expression([0,3*a,2*b,c]).replace(/−/g,"-").replace("²","^2");
    return {kind:"sum",title,view,x,parts,m,control:0,formula,report,
      guide:"Each bar shows a signed contribution to the gradient at the marked input. Compare the constant term with the others."} as const;
  }
  if(model==="amMatchSlope"){
    const gain=b*x**(b-1),m=a*gain;
    const report="Gradient "+decimal(m)+" · target "+decimal(c)+" · "+(gain===0?
      c===0?"Every coefficient works":"No solution":m===c?"Matched":"Required coefficient "+value(gain<0?-c:c,Math.abs(gain)).replace("-","−"));
    return {kind:"match",title:"Target for y = ax"+["","", "²","³","⁴"][b],x,control:1,view,m,target:c,gain,report,
      formula:term(String(a),String(b)),guide:"Hold x and the exponent fixed. Drag the coefficient a. A zero input can make the target impossible or make every coefficient work."} as const;
  }
  const [p,q]=model==="amRootPowers"?fractions[b-1]:[model==="amInversePowers"?-b:b,1];
  const termData=powerTerm(a,p,q),n=value(p,q),{y,m,note}=termData.read(x);
  const rule=term(String(a),n),formula=term(termData.factor,termData.index);
  const report=(m===null?note:"Gradient "+decimal(m))+" at x = "+decimal(x);
  const common={...termData,x,view,p,q,n,a,y,m,report,formula,rule};
  if(model==="amBringPower")return {...common,kind:"rule",control:2,title:"Coefficient and exponent",
    guide:"Multiply the coefficient by the old exponent. Subtract one from the old exponent. Read a zero power here as a constant term."} as const;
  return {...common,kind:"graph",control:0,title:model==="amRootPowers"?"Rational powers":"Reciprocal powers",
    guide:"Move x through zero. The graph shows real values only. Check values adds the tangent where a finite two-sided derivative exists. Readings use up to eight decimal places."} as const;
}

const field=(label:string,m=6):Limit=>[label,-m,m,1];
const a=field("Coefficient"),x=field("Input",3),view:Limit=["View",0,2,1];
const positive:Limit=["Multiplier",1,6,1];
export const amPowerDerivativesLabs:Record<AmPowerDerivativesModel,Activity>={
  amBringPower:{
    title:"Change the exponent",fields:[x,a,["Exponent",1,6,1],view],
    guide:["Choose a term and predict the two output numbers.","Change the exponent and check both operations.",
      "Try exponent one. Explain why the derivative no longer depends on the input."],result:v=>powerTrial("amBringPower",v).report
  },
  amCollectSlopes:{
    title:"Separate the contributions",fields:[x,field("Cubic",3),field("Quadratic",3),field("Linear"),field("Constant"),view],
    guide:["Read positive terms to the right and negative terms to the left.","Move the input to the opposite sign. Which bars change?",
      "Change only the constant. Compare the total gradients."],result:v=>powerTrial("amCollectSlopes",v).report
  },
  amInversePowers:{
    title:"Keep zero excluded",fields:[field("Input",4),positive,["Denominator power",1,4,1],view],
    guide:["Read the original reciprocal as a negative power.","Compare the two branches and gradients at equal distances from zero.",
      "Try x equal to zero. Decide whether there is a point to mark."],result:v=>powerTrial("amInversePowers",v).report
  },
  amRootPowers:{
    title:"Follow a rational exponent",fields:[field("Input",9),positive,["Power choice",1,fractions.length,1],view],
    guide:["Switch between square and cube roots and compare their domains.","Try a negative input and then zero.",
      "Check the derivative at a positive perfect square or cube."],result:v=>powerTrial("amRootPowers",v).report
  },
  amMatchSlope:{
    title:"Find the missing coefficient",fields:[x,a,["Power",1,4,1],field("Target",24),view],
    guide:["The solid dot gives your gradient. The ring marks the target.","Adjust the coefficient and look for a match.",
      "If no slider setting works, check for a fractional solution or a zero multiplier."],result:v=>powerTrial("amMatchSlope",v).report
  }
};
export const isAmPowerDerivativesModel=(key:string):key is AmPowerDerivativesModel=>Object.hasOwn(amPowerDerivativesLabs,key);
